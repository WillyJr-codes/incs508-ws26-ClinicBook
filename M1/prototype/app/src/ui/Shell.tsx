import { useEffect, useRef, type ReactNode } from 'react';
import { useApp } from '../sim/store';
import { Icon, type IconName } from './icons';

export interface NavItem { route: string; label: string; icon: IconName; badge?: number }

/** Two letters for the avatar. Titles such as "Dr." are skipped. */
function initials(name: string) {
  const words = name.split(' ').filter((w) => !w.endsWith('.'));
  return (words.length > 1 ? words[0][0] + words[words.length - 1][0] : name.slice(0, 2)).toUpperCase();
}

/**
 * The page frame: rail with navigation and the signed-in user, the main area and an optional right panel.
 * `current` names the nav route to highlight when the page route is not one of the nav routes, such as a change page.
 */
export function Shell(props: { nav: NavItem[]; children: ReactNode; panel?: ReactNode; panelLabel?: string; current?: string }) {
  const { user, world, text, lang, setLang, route, go, logout } = useApp();
  const mainRef = useRef<HTMLElement>(null);
  const first = route.split('/')[0];
  const active = props.current ?? first;

  // A new page starts at its content, so keyboard and screen reader users do not have to tab through the rail again.
  const shown = useRef(first);
  useEffect(() => {
    if (shown.current !== first) mainRef.current?.focus({ preventScroll: true });
    shown.current = first;
  }, [first]);

  if (!user) return null;
  const clinician = world.clinicians.find((c) => c.id === user.clinicianId);
  const roleLabel = clinician ? text.common.clinicianRoles[clinician.role] : text.common.roles[user.role];

  return (
    <div className="app" style={props.panel ? undefined : { gridTemplateColumns: '224px minmax(0,1fr)' }}>
      <aside>
        <div className="brand"><Icon name="mark" />{text.common.brand}</div>
        <nav aria-label={text.common.mainNav}>
          {props.nav.map((item) => (
            <button key={item.route} aria-current={item.route === active ? 'page' : undefined} onClick={() => go(item.route)}>
              <Icon name={item.icon} />
              {item.label}
              {item.badge ? <span className="n" aria-label={text.common.upcomingCount(item.badge)}>{item.badge}</span> : null}
            </button>
          ))}
        </nav>
        <div className="me">
          <span className="av" aria-hidden="true">{initials(user.name)}</span>
          <b>{user.name}<small>{roleLabel}</small></b>
          <div className="lang" role="group" aria-label={text.common.language}>
            <button lang="de" aria-pressed={lang === 'de'} onClick={() => setLang('de')}>{text.common.german}</button>
            <button lang="en" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>{text.common.english}</button>
          </div>
          <button className="btn col-span-full mt-1 flex items-center justify-center gap-2 max-[900px]:mt-0 max-[900px]:p-2" onClick={logout}>
            <Icon name="logout" />
            <span className="max-[900px]:sr-only">{text.common.logout}</span>
          </button>
        </div>
      </aside>
      <main ref={mainRef} tabIndex={-1} className={`outline-none ${props.panel ? '' : 'mr-[18px]'}`}>{props.children}</main>
      {props.panel ? <section className="panel" aria-label={props.panelLabel}>{props.panel}</section> : null}
    </div>
  );
}
