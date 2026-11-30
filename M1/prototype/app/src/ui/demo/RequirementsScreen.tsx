import { useState } from 'react';
import { useApp } from '../../sim/store';
import { features, levels, requirements, type Level } from '../../trace/requirements';
import { useJump } from './useJump';

const levelStyle: Record<Level, string> = {
  implemented: 'bg-acti text-actd',
  simulated: 'bg-c1 text-ink',
  stated: 'bg-c2 text-ink',
};

/** Every SRS requirement with its coverage level and a jump to where the prototype shows it. Needs no signed-in user. */
export function RequirementsScreen() {
  const { text, lang, user, go } = useApp();
  const jump = useJump();
  const [filter, setFilter] = useState<Level | null>(null);
  const t = text.demo.req;
  const shown = requirements.filter((r) => !filter || r.level === filter);
  const back = () => (window.history.length > 1 ? window.history.back() : go(user ? '' : 'login'));

  return (
    <main tabIndex={-1} className="outline-none mx-auto my-4 max-w-4xl px-4 py-5 sm:px-7 sm:py-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1>{t.title}</h1>
          <p className="mt-1 text-mut">{t.intro(requirements.length)}</p>
        </div>
        <button type="button" className="h-10 rounded-lg border border-edge px-4 font-medium hover:bg-acti" onClick={back}>
          {t.back}
        </button>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2" role="group" aria-label={t.filter}>
        {[null, ...levels].map((level) => (
          <button
            key={level ?? 'all'}
            type="button"
            aria-pressed={filter === level}
            onClick={() => setFilter(level)}
            className="h-10 rounded-lg border border-edge px-4 font-medium hover:bg-acti aria-pressed:border-act aria-pressed:bg-act aria-pressed:text-white"
          >
            {level ? t.levels[level] : t.all}
          </button>
        ))}
        <p className="ml-auto text-sm text-mut" aria-live="polite">{t.count(shown.length, requirements.length)}</p>
      </div>
      <p className="mt-3 text-sm text-mut">{filter ? t.levelNotes[filter] : levels.map((l) => `${t.levels[l]}: ${t.levelNotes[l]}`).join(' ')}</p>

      {shown.length === 0 && <p className="mt-6">{t.noMatch}</p>}
      {features.map((feature) => {
        const group = shown.filter((r) => r.feature === feature);
        if (group.length === 0) return null;
        return (
          <section key={feature} className="mt-8" aria-labelledby={`req-${feature}`}>
            <h2 id={`req-${feature}`}>{t.features[feature]}</h2>
            <ul className="divide-y divide-line">
              {group.map((r) => {
                const { route } = r;
                return (
                <li key={r.id} className="grid gap-x-4 gap-y-1 py-3 sm:grid-cols-[1fr_auto]">
                  <div>
                    <p className="flex flex-wrap items-center gap-2">
                      <b className="font-semibold">{r.id}</b>
                      <b className="font-medium">{r.title[lang]}</b>
                      <small className={`rounded-md px-2 py-0.5 text-[13px] font-medium ${levelStyle[r.level]}`}>{t.levels[r.level]}</small>
                    </p>
                    <p className="mt-1 text-sm">{r.how[lang]}</p>
                    <p className="mt-1 text-[13px] text-mut">
                      {t.where}: {r.where ?? t.notBuilt}
                    </p>
                  </div>
                  {route && (
                    <button
                      type="button"
                      className="h-10 self-start rounded-lg bg-act px-4 font-medium text-white hover:bg-actd"
                      aria-label={t.showMeFor(r.id)}
                      onClick={() => jump(r.user, route)}
                    >
                      {t.showMe}
                    </button>
                  )}
                </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </main>
  );
}
