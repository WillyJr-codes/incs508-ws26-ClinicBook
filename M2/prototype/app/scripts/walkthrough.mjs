// Walks the guided tour in the built index.html at PC and phone size, in both languages.
// Fails on a console error, sideways page overflow, or a tour card that covers the booking button.
// Run after `npm run build`: node scripts/walkthrough.mjs [path to Chromium]
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const pageUrl = new URL('../../index.html', import.meta.url).href;
const executablePath = process.argv[2] ?? process.env.CHROMIUM ?? '/usr/bin/chromium';
const browser = await chromium.launch({ executablePath });
const problems = [];
let steps = 0;

for (const [width, height] of [[1440, 900], [390, 844]]) {
  for (const lang of ['en', 'de']) {
    const page = await browser.newPage({ viewport: { width, height } });
    const where = { text: '' };
    page.on('console', (m) => m.type() === 'error' && problems.push(`${where.text}: ${m.text()}`));
    page.on('pageerror', (e) => problems.push(`${where.text}: ${e.message}`));
    await page.goto(pageUrl);
    if (lang === 'de') await page.getByRole('button', { name: 'Deutsch' }).click();
    const openTour = async () => {
      if (width < 1024) await page.locator('.demo button:visible').last().click();
      await page.getByText('Tour', { exact: true }).filter({ visible: true }).first().click();
    };
    await openTour();
    for (let feature = 0; feature < 5; feature++) {
      const card = page.locator('[class*="top-[52px]"]');
      await card.locator('li button').nth(feature).click();
      for (;;) {
        await page.waitForTimeout(120);
        steps++;
        where.text = `${width}px ${lang}: ${(await card.locator('h2').innerText()).trim()}`;
        const found = await page.evaluate(() => {
          const overflow = document.documentElement.scrollWidth - window.innerWidth;
          const card = document.querySelector('[class*="top-[52px]"]').getBoundingClientRect();
          const covered = [...document.querySelectorAll('.go')].some((b) => {
            const r = b.getBoundingClientRect();
            return r.width && r.left < card.right && r.right > card.left && r.top < card.bottom && r.bottom > card.top;
          });
          return { overflow, covered };
        });
        if (found.overflow > 0) problems.push(`${where.text}: page overflows by ${found.overflow}px`);
        if (found.covered) problems.push(`${where.text}: the tour card covers the booking button`);
        const next = card.locator('button.bg-act');
        const label = await next.innerText();
        const isLast = /finish|done|fertig|beenden|end/i.test(label);
        if (isLast) break;
        await next.click();
      }
      await card.locator('button.underline').last().click();
    }
    await page.close();
  }
}
await browser.close();
console.log(`${steps} tour steps checked in ${fileURLToPath(pageUrl)}`);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
