import { useEffect, useRef, type ReactNode } from 'react';

export interface StripItem { key: string; label: ReactNode }

/** A row of toggle buttons that scrolls sideways on a narrow screen. Used for days and for lanes. */
export function Strip(props: { label: string; items: StripItem[]; value: string; onChange: (key: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);

  // Keep the chosen button in view when the strip is wider than the screen.
  useEffect(() => {
    const strip = ref.current;
    const chosen = strip?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!strip || !chosen) return;
    strip.scrollLeft = chosen.offsetLeft - (strip.clientWidth - chosen.offsetWidth) / 2;
  }, [props.value]);

  return (
    <div ref={ref} className="st-strip" role="group" aria-label={props.label}>
      {props.items.map((item) => (
        <button key={item.key} type="button" aria-pressed={item.key === props.value} onClick={() => props.onChange(item.key)}>
          {item.label}
        </button>
      ))}
    </div>
  );
}
