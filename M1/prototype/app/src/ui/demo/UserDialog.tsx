import type { RefObject } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { signInUserIds } from '../../sim/seed';
import { useApp } from '../../sim/store';
import { Icon } from '../icons';

/** Switches the signed-in user without going through the login page. */
export function UserDialog(props: { open: boolean; onOpenChange: (open: boolean) => void; returnFocus: RefObject<HTMLElement | null> }) {
  const { world, user, text, login, logout } = useApp();
  const t = text.demo.users;
  const choose = (id: string) => {
    login(id);
    props.onOpenChange(false);
  };

  return (
    <Dialog.Root open={props.open} onOpenChange={props.onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-ink/40" />
        <Dialog.Popup
          finalFocus={props.returnFocus}
          className="fixed left-1/2 top-1/2 z-50 max-h-[85dvh] w-[calc(100%-1rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl bg-white p-5 text-ink shadow-s3"
        >
          <div className="flex items-start justify-between gap-3">
            <Dialog.Title className="text-base font-semibold">{t.title}</Dialog.Title>
            <Dialog.Close className="grid size-10 place-items-center rounded-lg hover:bg-acti" aria-label={text.common.close}>
              <Icon name="close" />
            </Dialog.Close>
          </div>
          <Dialog.Description className="mt-1 text-sm text-mut">{t.note}</Dialog.Description>
          <ul className="mt-4 grid gap-1.5">
            {world.users.filter((u) => signInUserIds.includes(u.id)).map((u) => (
              <li key={u.id}>
                <button
                  type="button"
                  onClick={() => choose(u.id)}
                  aria-current={user?.id === u.id ? 'true' : undefined}
                  className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 hover:bg-acti aria-[current]:bg-acti"
                >
                  <b className="font-semibold">{u.name}</b>
                  <small className="text-[13px] text-mut">
                    {text.common.roles[u.role]}
                    {u.status ? `, ${text.common.patientStatus[u.status]}` : ''}
                    {user?.id === u.id ? `, ${t.current}` : ''}
                  </small>
                </button>
              </li>
            ))}
          </ul>
          {user && (
            <button
              type="button"
              onClick={() => {
                logout();
                props.onOpenChange(false);
              }}
              className="mt-3 w-full rounded-xl border border-edge px-3 py-2.5 text-center font-medium hover:bg-acti"
            >
              {t.loggedOut}
            </button>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
