import { useRef, useState, type FormEvent } from 'react';
import { config } from '../../config';
import { setChannel, type Channel } from '../../domain';
import { useApp } from '../../sim/store';
import { Notice } from './Notice';
import { PatientShell } from './PatientShell';

/** Reminder channel: email by default, SMS asks for a mobile number (R49, R50). */
export function Reminders() {
  const { world, user, text, run } = useApp();
  const t = text.patient.reminders;
  const saved = user ? world.settings[user.id] : undefined;
  const [channel, setPick] = useState<Channel>(saved?.channel ?? 'email');
  const [mobile, setMobile] = useState(saved?.mobile ?? '');
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const mobileRef = useRef<HTMLInputElement>(null);
  if (!user) return null;

  const save = (e: FormEvent) => {
    e.preventDefault();
    const result = run((w) => setChannel(w, user.id, channel, mobile.trim() || undefined));
    setDone(null);
    if (!result.ok) {
      setError(text.common.reasons[result.reason]);
      mobileRef.current?.focus();
      return;
    }
    setError(null);
    setDone(t.saved(text.patient.channel[channel]));
  };

  const option = 'flex items-center gap-3 rounded-xl bg-soft px-4 py-3 shadow-[inset_0_0_0_1px_var(--line)] has-checked:bg-acti has-checked:shadow-[inset_0_0_0_2px_var(--act)]';
  return (
    <PatientShell>
      <form className="flex max-w-xl flex-col gap-4" onSubmit={save} noValidate>
        <h1>{t.title}</h1>
        <p>{t.intro(config.reminderHours)}</p>
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 font-semibold">{t.legend}</legend>
          <label className={option}>
            <input className="accent-act" type="radio" name="channel" checked={channel === 'email'} onChange={() => { setPick('email'); setError(null); }} />
            {t.email(user.email)}
          </label>
          <label className={option}>
            <input className="accent-act" type="radio" name="channel" checked={channel === 'sms'} onChange={() => setPick('sms')} />
            {t.sms}
          </label>
        </fieldset>
        {channel === 'sms' ? (
          <div className="flex flex-col gap-1.5">
            <label htmlFor="mobile" className="font-semibold">{t.mobile}</label>
            <input
              id="mobile"
                ref={mobileRef}
              type="tel"
              autoComplete="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? 'mobile-error' : 'mobile-hint'}
              className="rounded-xl bg-white px-4 py-3 shadow-[inset_0_0_0_1px_var(--edge)] focus-visible:outline-2"
            />
            {error ? <p id="mobile-error" role="alert" className="font-medium text-em">{error}</p> : <p id="mobile-hint" className="text-[14px] text-mut">{t.mobileHint}</p>}
          </div>
        ) : null}
        <button className="go mt-0 w-auto self-start px-8" type="submit">{t.save}</button>
        <Notice kind="ok">{done}</Notice>
      </form>
    </PatientShell>
  );
}
