import type { ReactNode } from 'react';
import { Icon } from '../icons';

/**
 * Feedback after an action. Icon and text carry the meaning, not color. Render it without children before there is
 * feedback: screen readers only announce text that appears in a region that is already on the page.
 */
export function Notice(props: { kind: 'ok' | 'error'; children?: ReactNode; action?: { label: string; onClick: () => void } }) {
  const ok = props.kind === 'ok';
  return (
    <div role="status">
      {props.children ? (
        <p
          className={`flex items-start gap-2.5 rounded-2xl px-4 py-3.5 text-[14px] ${ok ? 'bg-acti' : 'bg-ems text-em shadow-[inset_0_0_0_1px_var(--color-emedge)]'}`}
        >
          <Icon name={ok ? 'check' : 'warning'} />
          <span className="flex-1">{props.children}</span>
          {props.action ? <button className="link" onClick={props.action.onClick}>{props.action.label}</button> : null}
        </p>
      ) : null}
    </div>
  );
}
