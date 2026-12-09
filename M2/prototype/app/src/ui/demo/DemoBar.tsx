import { useRef, useState } from 'react';
import { Menu } from '@base-ui/react/menu';
import { useApp } from '../../sim/store';
import { Icon } from '../icons';
import { LogDrawer } from './LogDrawer';
import { UserDialog } from './UserDialog';
import { closeTour, openTour } from './tourState';

const MINUTES_PER_HOUR = 60;
const MINUTES_PER_DAY = 24 * MINUTES_PER_HOUR;

const barButton = 'h-8 rounded-lg px-3 hover:bg-white/15';
const menuItem = 'flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-sm outline-none data-[highlighted]:bg-white/15';

/** Dark demo bar above the product. It is never styled like the product, so a reviewer can tell the two apart. */
export function DemoBar() {
  const { world, text, fmt, tick, conflictArmed, armConflict, go, reset } = useApp();
  const t = text.demo.bar;
  const [logsOpen, setLogsOpen] = useState(false);
  const [usersOpen, setUsersOpen] = useState(false);
  const returnFocus = useRef<HTMLElement | null>(null);
  const menuButton = useRef<HTMLButtonElement | null>(null);

  const steps = [
    { label: t.plus15, minutes: 15 },
    { label: t.plus1h, minutes: MINUTES_PER_HOUR },
    { label: t.plus1d, minutes: MINUTES_PER_DAY },
  ];
  const openLogs = (opener: HTMLElement | null) => {
    returnFocus.current = opener;
    setLogsOpen(true);
  };
  const openUsers = (opener: HTMLElement | null) => {
    returnFocus.current = opener;
    setUsersOpen(true);
  };
  const resetAll = () => {
    closeTour();
    reset();
  };

  return (
    <>
      <div className="demo" role="group" aria-label={t.label}>
        <b className="font-semibold">{t.label}</b>
        <p className="ml-3 flex items-baseline gap-2">
          <small className="sr-only text-[13px] text-white/70 sm:not-sr-only">{t.clock}</small>
          <time dateTime={new Date(world.now).toISOString()} className="font-semibold">{fmt.dayTime(world.now)}</time>
        </p>

        <div className="ml-auto hidden items-center gap-1.5 lg:flex">
          {steps.map((s) => (
            <button key={s.minutes} type="button" className={barButton} aria-label={t.stepBy(s.label)} onClick={() => tick(s.minutes)}>
              {s.label}
            </button>
          ))}
          <button type="button" className={barButton} aria-pressed={conflictArmed} onClick={() => armConflict(!conflictArmed)}>
            {t.conflict}
          </button>
          <button type="button" className={barButton} onClick={(e) => openLogs(e.currentTarget)}>{t.logs}</button>
          <button type="button" className={barButton} onClick={() => go('requirements')}>{t.requirements}</button>
          <button id="demo-tour-btn" type="button" className={barButton} onClick={openTour}>{t.tour}</button>
          <button type="button" className={barButton} onClick={(e) => openUsers(e.currentTarget)}>{t.switchUser}</button>
          <button type="button" className={barButton} onClick={resetAll}>{t.reset}</button>
        </div>

        <Menu.Root>
          <Menu.Trigger id="demo-menu-btn" ref={menuButton} className={`${barButton} ml-auto lg:hidden`}>{t.menu}</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner align="end" sideOffset={6} className="z-50">
              <Menu.Popup className="min-w-60 rounded-xl bg-ink p-1.5 text-white shadow-s3">
                {steps.map((s) => (
                  <Menu.Item key={s.minutes} className={menuItem} onClick={() => tick(s.minutes)} closeOnClick={false}>
                    {t.stepBy(s.label)}
                  </Menu.Item>
                ))}
                <Menu.CheckboxItem className={menuItem} checked={conflictArmed} onCheckedChange={armConflict} closeOnClick={false}>
                  {t.conflict}
                  <Menu.CheckboxItemIndicator><Icon name="check" /></Menu.CheckboxItemIndicator>
                </Menu.CheckboxItem>
                <Menu.Item className={menuItem} onClick={() => openLogs(menuButton.current)}>{t.logs}</Menu.Item>
                <Menu.Item className={menuItem} onClick={() => go('requirements')}>{t.requirements}</Menu.Item>
                <Menu.Item className={menuItem} onClick={openTour}>{t.tour}</Menu.Item>
                <Menu.Item className={menuItem} onClick={() => openUsers(menuButton.current)}>{t.switchUser}</Menu.Item>
                <Menu.Item className={menuItem} onClick={resetAll}>{t.reset}</Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </div>

      <LogDrawer open={logsOpen} onOpenChange={setLogsOpen} returnFocus={returnFocus} />
      <UserDialog open={usersOpen} onOpenChange={setUsersOpen} returnFocus={returnFocus} />
    </>
  );
}
