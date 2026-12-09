import { useId, useState } from 'react';
import { blockedUntil } from '../../domain';
import { useApp } from '../../sim/store';
import { Shell } from '../Shell';
import { Booking } from '../patient/Booking';
import { receptionNav } from './shared';

/** Two letters for the avatar circle. */
function initials(name: string) {
  const words = name.split(' ');
  return (words.length > 1 ? words[0][0] + words[words.length - 1][0] : name.slice(0, 2)).toUpperCase();
}

/** Reception books for a patient who phones or walks in (R12). A blocked patient can be booked here. */
export function BookForPatient() {
  const { world, text, fmt } = useApp();
  const [query, setQuery] = useState('');
  const [patientId, setPatientId] = useState<string | null>(null);
  const searchId = useId();

  const nav = receptionNav(text);
  const patient = world.users.find((u) => u.id === patientId && u.role === 'patient');

  if (patient) {
    return (
      <Booking
        patientId={patient.id}
        allowConfidential
        renderShell={(main, panel) => (
          <Shell nav={nav} panel={panel}>
            <div className="bar">
              <span className="lab">{text.staff.book.forPatient(patient.name)}</span>
              <button type="button" className="btn ml-auto" onClick={() => setPatientId(null)}>{text.staff.book.another}</button>
            </div>
            {main}
          </Shell>
        )}
      />
    );
  }

  const needle = query.trim().toLowerCase();
  const matches = world.users
    .filter((u) => u.role === 'patient')
    .filter((u) => !needle || u.name.toLowerCase().includes(needle) || u.id.toLowerCase().includes(needle));

  return (
    <Shell nav={nav}>
      <h1 className="mb-4">{text.staff.book.title}</h1>
      <div className="mt-4 max-w-md">
        <label htmlFor={searchId} className="lab block mb-1.5">{text.staff.book.searchLabel}</label>
        <input
          id={searchId}
          type="search"
          autoComplete="off"
          value={query}
          placeholder={text.staff.book.placeholder}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-[11px] bg-white px-3.5 py-3 text-base shadow-[inset_0_0_0_1px_var(--edge)] focus-visible:outline-2"
        />
      </div>
      <p className="note mb-3" role="status">{matches.length === 0 ? text.staff.book.none : text.staff.book.count(matches.length)}</p>
      <ul aria-label={text.staff.book.list} className="grid list-none gap-3 [grid-template-columns:repeat(auto-fill,minmax(280px,1fr))]">
        {matches.map((p) => {
          const until = blockedUntil(world, p.id);
          return (
            <li key={p.id}>
              <button type="button" className="t h-full w-full" onClick={() => setPatientId(p.id)}>
                <span className="av row-span-2" aria-hidden="true">{initials(p.name)}</span>
                <b>{p.name}</b>
                <i>{text.staff.book.id(p.id)}{p.status ? `, ${text.common.patientStatus[p.status]}` : ''}</i>
                {until !== null ? <span className="col-span-full mt-2 text-sm font-medium text-em">{text.staff.book.blocked(fmt.day(until))}</span> : null}
              </button>
            </li>
          );
        })}
      </ul>
    </Shell>
  );
}
