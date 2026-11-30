import type { RefObject } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { Tabs } from '@base-ui/react/tabs';
import { config } from '../../config';
import { useApp } from '../../sim/store';
import { Icon } from '../icons';

const tabClass =
  'rounded-lg px-3 py-1.5 text-sm font-medium text-mut data-[active]:bg-white data-[active]:text-ink data-[active]:shadow-s1 data-[active]:font-semibold';
const meta = 'text-[13px] text-mut';

/** The three things the system hands to the outside: messages, MediDesk entries and audit entries (R11, R45, R46, R55). */
export function LogDrawer(props: { open: boolean; onOpenChange: (open: boolean) => void; returnFocus: RefObject<HTMLElement | null> }) {
  const { world, text, fmt } = useApp();
  const t = text.demo.logs;
  const clinicianName = (id: string) => world.clinicians.find((c) => c.id === id)?.name ?? id;
  const userName = (id: string) => world.users.find((u) => u.id === id)?.name ?? t.unknownUser;
  const contact = text.common.reception.phone(config.reception.phone);
  const newestFirst = <T,>(list: T[]) => [...list].reverse();

  return (
    <Dialog.Root open={props.open} onOpenChange={props.onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-ink/40" />
        <Dialog.Popup
          finalFocus={props.returnFocus}
          className="fixed inset-y-0 right-0 z-50 flex w-full flex-col bg-soft text-ink shadow-s3 sm:w-[30rem]"
        >
          <div className="flex items-center justify-between gap-3 border-b border-edge px-5 py-4">
            <Dialog.Title className="text-base font-semibold">{t.title}</Dialog.Title>
            <Dialog.Close className="grid size-10 place-items-center rounded-lg hover:bg-acti" aria-label={text.common.close}>
              <Icon name="close" />
            </Dialog.Close>
          </div>
          <p className={`${meta} px-5 pt-3`}>{t.note}</p>
          <Tabs.Root defaultValue="outbox" className="flex min-h-0 flex-1 flex-col">
            <Tabs.List aria-label={t.list} className="mx-5 mt-3 grid grid-cols-3 gap-1 rounded-xl bg-rail p-1">
              <Tabs.Tab value="outbox" className={tabClass}>{t.outbox}</Tabs.Tab>
              <Tabs.Tab value="medidesk" className={tabClass}>{t.medidesk}</Tabs.Tab>
              <Tabs.Tab value="audit" className={tabClass}>{t.audit}</Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value="outbox" className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
              {world.outbox.length === 0 ? (
                <p className={meta}>{t.emptyOutbox}</p>
              ) : (
                <ul className="grid gap-3">
                  {newestFirst(world.outbox).map((m) => {
                    const typeName = m.type ? text.common.types[m.type].name : null;
                    const when = fmt.dayTime(m.start);
                    const body =
                      m.kind === 'reminder'
                        ? t.message.reminder(when, clinicianName(m.clinicianId), typeName, contact)
                        : t.message[m.kind](when, clinicianName(m.clinicianId), typeName);
                    return (
                      <li key={m.id} className="rounded-xl bg-white p-3 shadow-s1">
                        <p className={meta}>
                          {fmt.dayTime(m.at)}, {t.via(t.channels[m.channel], m.to)}, {userName(m.patientId)}
                        </p>
                        <p className="mt-1">{body}</p>
                      </li>
                    );
                  })}
                </ul>
              )}
            </Tabs.Panel>

            <Tabs.Panel value="medidesk" className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
              {world.medidesk.length === 0 ? (
                <p className={meta}>{t.emptyMedidesk}</p>
              ) : (
                <ul className="grid gap-3">
                  {newestFirst(world.medidesk).map((e) => (
                    <li key={e.id} className="rounded-xl bg-white p-3 shadow-s1">
                      <p className={meta}>{fmt.dayTime(e.at)}</p>
                      <p className="mt-1">{t.medideskLine(t.medideskActions[e.action], clinicianName(e.clinicianId), fmt.dayTime(e.start))}</p>
                    </li>
                  ))}
                </ul>
              )}
            </Tabs.Panel>

            <Tabs.Panel value="audit" className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
              {world.audit.length === 0 ? (
                <p className={meta}>{t.emptyAudit}</p>
              ) : (
                <ul className="grid gap-3">
                  {newestFirst(world.audit).map((e) => (
                    <li key={e.id} className="rounded-xl bg-white p-3 shadow-s1">
                      <p className={meta}>
                        {fmt.dayTime(e.at)}, {userName(e.userId)}
                      </p>
                      <p className="mt-1">
                        {t.auditActions[e.action]}: {e.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </Tabs.Panel>
          </Tabs.Root>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
