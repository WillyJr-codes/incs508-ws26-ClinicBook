import { config } from '../../config';
import { useApp } from '../../sim/store';
import { Icon } from '../icons';
import { Shell } from '../Shell';
import { receptionNav } from './shared';

/** One printable page for the front desk (R43). The print rules in styles.css hide the rail and the demo bar. */
export function QuickGuide() {
  const { text } = useApp();
  const g = text.staff.guide;
  const sections = g.sections({
    backDays: config.scheduleBackDays,
    horizonDays: config.horizonDays,
    noShowMinutes: config.noShowWaitMinutes,
    limit: config.noShowLimit,
    windowDays: config.noShowWindowDays,
    blockDays: config.blockDays,
    cutoffHours: config.changeCutoffHours,
  });

  return (
    <Shell nav={receptionNav(text)}>
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1>{g.title}</h1>
          <p className="mt-1 text-mut">{g.lead}</p>
        </div>
        <button type="button" className="btn st-noprint flex items-center gap-2" onClick={() => window.print()}>
          <Icon name="print" />{g.print}
        </button>
      </div>
      <div className="st-guide grid gap-4 md:grid-cols-2">
        {sections.map((section) => (
          <section key={section.title} className="rounded-[14px] bg-soft p-5 shadow-[inset_0_0_0_1px_var(--line)]">
            <h2>{section.title}</h2>
            <ol className="list-decimal space-y-1.5 pl-5">
              {section.steps.map((step) => <li key={step}>{step}</li>)}
            </ol>
          </section>
        ))}
      </div>
    </Shell>
  );
}
