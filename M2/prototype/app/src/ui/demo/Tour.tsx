import { useEffect, useRef, useState } from 'react';
import { useApp } from '../../sim/store';
import { Icon } from '../icons';
import { tourFeatures, tourPaths, type TourFeature } from './tourPaths';
import { closeTour, openTour, showTourStep, useTour } from './tourState';
import { useJump } from './useJump';

const iconButton = 'grid size-9 place-items-center rounded-lg hover:bg-acti';
const textButton = 'h-10 rounded-lg px-4 text-center font-medium';

/** Puts focus back on whichever tour opener the bar shows at this width. */
function focusTourOpener() {
  for (const id of ['demo-tour-btn', 'demo-menu-btn']) {
    const el = document.getElementById(id);
    el?.focus();
    if (el && document.activeElement === el) return;
  }
}

/**
 * A small card, not a dialog: the product stays usable while it is open. It sits at the top on a phone, because the
 * booking button is pinned to the bottom there, and in a bottom corner on larger screens.
 */
export function Tour() {
  const tour = useTour();
  const { text } = useApp();
  const jump = useJump();
  const [collapsed, setCollapsed] = useState(false);
  const [side, setSide] = useState<'left' | 'right'>('right');
  const card = useRef<HTMLElement>(null);
  const t = text.demo.tour;

  // Picking a path unmounts the picker button, so the card takes focus again.
  useEffect(() => {
    if (tour.open) card.current?.focus();
  }, [tour.open, tour.feature]);

  // On a phone the card covers the top of the page, so the page moves down by the card's height while it is open.
  useEffect(() => {
    const el = card.current;
    if (!tour.open || !el) return;
    const phone = window.matchMedia('(max-width: 639px)');
    const root = document.documentElement.style;
    const update = () => root.setProperty('--tour-h', phone.matches ? `${el.offsetHeight + 8}px` : '0px');
    const observer = new ResizeObserver(update);
    observer.observe(el);
    phone.addEventListener('change', update);
    return () => {
      observer.disconnect();
      phone.removeEventListener('change', update);
      root.removeProperty('--tour-h');
    };
  }, [tour.open]);

  if (!tour.open) return null;

  const showStep = (feature: TourFeature, step: number) => {
    const target = tourPaths[feature][step];
    showTourStep(feature, step);
    jump(target.user, target.route);
  };
  const close = () => {
    closeTour();
    focusTourOpener();
  };

  const feature = tour.feature;
  const steps = feature ? tourPaths[feature] : [];
  const last = steps.length - 1;
  const copy = feature ? t[feature].steps[tour.step] : null;

  return (
    <section
      ref={card}
      tabIndex={-1}
      onKeyDown={(e) => { if (e.key === 'Escape') close(); }}
      aria-label={t.region}
      className={`fixed inset-x-2 top-[52px] z-[8] rounded-2xl bg-white p-4 text-ink shadow-s3 outline-none ring-1 ring-edge sm:inset-x-auto sm:bottom-4 sm:top-auto sm:w-80 ${side === 'left' ? 'sm:left-4' : 'sm:right-4'}`}
    >
      <div className="flex items-center justify-between gap-2">
        <p className="text-[13px] font-medium text-mut">{feature ? t.stepOf(tour.step + 1, steps.length) : t.open}</p>
        <div className="flex">
          {feature && (
            <button type="button" className="h-9 rounded-lg px-2 text-sm text-act underline" aria-expanded={!collapsed} onClick={() => setCollapsed(!collapsed)}>
              {collapsed ? t.expand : t.collapse}
            </button>
          )}
          <button type="button" className={`${iconButton} max-sm:hidden`} aria-label={t.moveSide} onClick={() => setSide(side === 'left' ? 'right' : 'left')}>
            <Icon name="arrow" />
          </button>
          <button type="button" className={iconButton} aria-label={t.close} onClick={close}>
            <Icon name="close" />
          </button>
        </div>
      </div>

      {feature && copy ? (
        <div>
          <div aria-live="polite">
            <h2 className="mb-0 mt-1">{copy.title}</h2>
            {!collapsed && (
              <>
                <p className="mt-1 text-sm">{copy.body}</p>
                <p className="mt-2 text-[13px] text-mut">
                  {t.shows}: {steps[tour.step].reqs.join(', ')}
                </p>
              </>
            )}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button type="button" className={`${textButton} border border-edge hover:bg-acti disabled:opacity-50`} disabled={tour.step === 0} onClick={() => showStep(feature, tour.step - 1)}>
              {t.back}
            </button>
            <button type="button" className={`${textButton} bg-act text-white hover:bg-actd`} onClick={() => (tour.step === last ? close() : showStep(feature, tour.step + 1))}>
              {tour.step === last ? t.finish : t.next}
            </button>
            <button type="button" className="ml-auto h-10 rounded-lg px-2 text-sm text-act underline" onClick={openTour}>
              {t.paths}
            </button>
          </div>
        </div>
      ) : (
        <div>
          <h2 className="mb-0 mt-1">{t.pick}</h2>
          <p className="mt-1 text-sm">{t.pickNote}</p>
          <ul className="mt-3 grid gap-1.5">
            {tourFeatures.map((f) => (
              <li key={f}>
                <button type="button" className="w-full rounded-lg border border-edge px-3 py-2.5 hover:bg-acti" onClick={() => showStep(f, 0)}>
                  {t[f].name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
