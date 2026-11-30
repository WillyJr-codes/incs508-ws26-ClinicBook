// Writes the traceability table into M1/prototype/README.md, between the trace markers.
// Run from M1/prototype/app: node scripts/trace-table.mjs      (rewrites the README)
//                            node scripts/trace-table.mjs --print   (prints the table only)
// Node strips the TypeScript types itself; requirements.ts has no runtime imports for that reason.
import { readFileSync, writeFileSync } from 'node:fs';
import { requirements } from '../src/trace/requirements.ts';

const readmeUrl = new URL('../../README.md', import.meta.url);
const start = '<!-- trace:start -->';
const end = '<!-- trace:end -->';

const cell = (s) => s.replaceAll('|', '\\|');
const cap = (s) => s[0].toUpperCase() + s.slice(1);

function showMe(r) {
  if (!r.route) return 'Not in the prototype';
  const who = r.user === null ? 'logged out' : r.user ?? 'any user';
  return `\`#/${r.route}\` as ${who}`;
}

const rows = requirements.map((r) =>
  `| ${r.id} | ${r.feature} | ${cap(r.level)} | ${cell(r.where ?? 'none')} | ${cell(showMe(r))} | ${cell(r.title.en)}. ${cell(r.how.en)} |`,
);
const table = ['| ID | Feature | Level | Where | Show me | Requirement and how to see it |', '|---|---|---|---|---|---|', ...rows].join('\n');

if (process.argv.includes('--print')) {
  console.log(table);
} else {
  const readme = readFileSync(readmeUrl, 'utf8');
  const from = readme.indexOf(start);
  const to = readme.indexOf(end);
  if (from === -1 || to === -1 || to < from) throw new Error(`README.md needs ${start} and ${end} markers, in that order.`);
  writeFileSync(readmeUrl, `${readme.slice(0, from + start.length)}\n${table}\n${readme.slice(to)}`);
  console.log(`Wrote ${requirements.length} rows to M1/prototype/README.md`);
}
