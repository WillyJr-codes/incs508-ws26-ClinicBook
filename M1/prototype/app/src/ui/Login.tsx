import { config } from '../config';
import type { Role, User } from '../domain';
import { signInUserIds } from '../sim/seed';
import { useApp } from '../sim/store';
import { Icon } from './icons';

const groups: Role[] = ['patient', 'reception', 'clinician'];

/** Simulated university login. It shows the data the login hands over: ID, name, email and status (R44). */
export function Login() {
  const { world, text, lang, setLang, login, sessionEnded } = useApp();
  const t = text.common.login;

  const status = (u: User) => {
    if (u.status) return text.common.patientStatus[u.status];
    const clinician = world.clinicians.find((c) => c.id === u.clinicianId);
    return clinician ? text.common.clinicianRoles[clinician.role] : text.common.roles[u.role];
  };

  return (
    <main tabIndex={-1} className="outline-none mx-auto my-[18px] max-w-5xl max-[900px]:mx-2">
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="brand p-0"><Icon name="mark" />{text.common.brand}</div>
        <div className="lang ml-auto w-56" role="group" aria-label={text.common.language}>
          <button lang="de" aria-pressed={lang === 'de'} onClick={() => setLang('de')}>{text.common.german}</button>
          <button lang="en" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>{text.common.english}</button>
        </div>
      </div>
      <h1>{t.title}</h1>
      <p className="mb-4 mt-1 text-mut">{t.intro}</p>
      {sessionEnded ? (
        <p role="status" className="mb-5 flex items-start gap-2.5 rounded-2xl bg-acti px-4 py-3.5 text-[14px]">
          <Icon name="clock" />
          {t.sessionEnded(config.sessionMinutes)}
        </p>
      ) : null}
      <p className="mb-4 text-[14px] font-semibold">{t.handedOver}</p>
      {groups.map((role) => (
        <section key={role} className="mb-6" aria-labelledby={`login-${role}`}>
          <h2 id={`login-${role}`}>{t.groups[role]}</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {world.users.filter((u) => u.role === role && signInUserIds.includes(u.id)).map((u) => (
              <li key={u.id} className="flex flex-col gap-3 rounded-2xl bg-soft p-4 shadow-[inset_0_0_0_1px_var(--line),var(--s1)]">
                <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-[14px]">
                  <dt className="text-mut">{t.userId}</dt><dd className="break-all font-medium">{u.id}</dd>
                  <dt className="text-mut">{t.name}</dt><dd className="font-medium">{u.name}</dd>
                  <dt className="text-mut">{t.email}</dt><dd className="break-all font-medium">{u.email}</dd>
                  <dt className="text-mut">{t.status}</dt><dd className="font-medium">{status(u)}</dd>
                </dl>
                <p className="text-[14px] text-mut">{t.hints[u.id]}</p>
                <button className="btn mt-auto" aria-label={t.signIn(u.name)} onClick={() => login(u.id)}>{t.signInShort}</button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
