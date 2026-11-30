import type { ReactNode } from 'react';
import { Icon } from '../icons';

/** Feedback after an action. Success is announced politely, a refusal at once. Icon and text carry the meaning, not color. */
export function Notice(props: { kind: 'ok' | 'error'; children: ReactNode; action?: { label: string; onClick: () => void } }) {
  const ok = props.kind === 'ok';
  return (
    <p
      role={ok ? 'status' : 'alert'}
      className={`flex items-start gap-2.5 rounded-2xl px-4 py-3.5 text-[14px] ${ok ? 'bg-acti' : 'bg-[#F6E4E9] text-em shadow-[inset_0_0_0_1px_#E4BFC9]'}`}
    >
      <Icon name={ok ? 'check' : 'warning'} />
      <span className="flex-1">{props.children}</span>
      {props.action ? <button className="link" onClick={props.action.onClick}>{props.action.label}</button> : null}
    </p>
  );
}
