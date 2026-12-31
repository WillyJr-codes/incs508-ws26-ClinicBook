import { useEffect, useRef, type KeyboardEvent, type ReactNode } from 'react';

export interface StripItem { key: string; label: ReactNode }

/**
 * A row of toggle buttons that scrolls sideways on a narrow screen. Used for days and for lanes.
 * Tab stops on the chosen button only; the arrow keys, Home and End move between buttons.
 */
export function Strip(props: { label: string; items: StripItem[]; value: string; onChange: (key: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);

  // Keep the chosen button in view when the strip is wider than the screen.
  useEffect(() => {
    const strip = ref.current;
    const chosen = strip?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!strip || !chosen) return;
    strip.scrollLeft = chosen.offsetLeft - (strip.clientWidth - chosen.offsetWidth) / 2;
  }, [props.value]);

  const moveFocus = (e: KeyboardEvent<HTMLDivElement>) => {
    const buttons = [...(ref.current?.querySelectorAll<HTMLButtonElement>('button') ?? [])];
    const at = buttons.indexOf(document.activeElement as HTMLButtonElement);
    if (at < 0) return;
    const next = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: buttons.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    buttons[(next + buttons.length) % buttons.length].focus();
  };

  const hasChosen = props.items.some((item) => item.key === props.value);

  return (
    <div ref={ref} className="st-strip" role="group" aria-label={props.label} onKeyDown={moveFocus}>
      {props.items.map((item, i) => {
        const chosen = item.key === props.value;
        return (
          <button
            key={item.key}
            type="button"
            aria-pressed={chosen}
            tabIndex={chosen || (!hasChosen && i === 0) ? 0 : -1}
            onClick={() => props.onChange(item.key)}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
