// The simulated app state: world, signed-in user, language, hash route and the demo clock.
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { config } from '../config';
import { advance, takeSlot, type Lang, type Result, type Slot, type TypeId, type User, type World } from '../domain';
import { formats, texts, type Formats, type Text } from '../i18n';
import { createWorld } from './seed';

interface App {
  world: World;
  user: User | null;
  lang: Lang;
  setLang(lang: Lang): void;
  text: Text;
  fmt: Formats;
  /** Hash without '#/', for example 'book' or 'change/a12'. */
  route: string;
  go(route: string): void;
  login(userId: string): void;
  logout(): void;
  /** Applies the result's world when ok. Counts as user activity. */
  run(fn: (w: World) => Result): Result;
  /** Like run, but if a conflict is armed another user takes `slot` first (R09, R17). */
  runOnSlot(type: TypeId, slot: Slot, fn: (w: World) => Result): Result;
  apply(fn: (w: World) => World): void;
  /** Moves the demo clock, sends due reminders and ends an idle session (R56). */
  tick(minutes: number): void;
  armConflict(on: boolean): void;
  conflictArmed: boolean;
  /** True after an idle logout, until the next login. */
  sessionEnded: boolean;
  reset(): void;
}

const Context = createContext<App | null>(null);

const homeRoute = { patient: 'book', reception: 'schedule', clinician: 'my-schedule' } as const;
const readRoute = () => window.location.hash.replace(/^#\/?/, '');

export function AppProvider({ children }: { children: ReactNode }) {
  const [world, setWorld] = useState<World>(createWorld);
  const worldRef = useRef(world);
  const [userId, setUserId] = useState<string | null>(null);
  const [lang, setLang] = useState<Lang>('en');
  const [route, setRoute] = useState(readRoute);
  const [conflictArmed, setConflictArmed] = useState(false);
  const [sessionEnded, setSessionEnded] = useState(false);
  const idleMinutes = useRef(0);
  const armedRef = useRef(false);

  useEffect(() => {
    const onHash = () => setRoute(readRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const commit = useCallback((next: World) => {
    worldRef.current = next;
    setWorld(next);
  }, []);

  const go = useCallback((to: string) => {
    idleMinutes.current = 0;
    window.location.hash = `/${to}`;
  }, []);

  const user = world.users.find((u) => u.id === userId) ?? null;

  const login = useCallback(
    (id: string) => {
      const next = worldRef.current.users.find((u) => u.id === id);
      if (!next) return;
      setUserId(id);
      setSessionEnded(false);
      go(homeRoute[next.role]);
    },
    [go],
  );

  const logout = useCallback(() => {
    setUserId(null);
    go('login');
  }, [go]);

  const run = useCallback(
    (fn: (w: World) => Result): Result => {
      idleMinutes.current = 0;
      const result = fn(worldRef.current);
      if (result.ok) commit(result.world);
      return result;
    },
    [commit],
  );

  const armConflict = useCallback((on: boolean) => {
    armedRef.current = on;
    setConflictArmed(on);
  }, []);

  const runOnSlot = useCallback(
    (type: TypeId, slot: Slot, fn: (w: World) => Result): Result => {
      if (armedRef.current) {
        commit(takeSlot(worldRef.current, type, slot));
        armConflict(false);
      }
      return run(fn);
    },
    [commit, run, armConflict],
  );

  const apply = useCallback(
    (fn: (w: World) => World) => {
      idleMinutes.current = 0;
      commit(fn(worldRef.current));
    },
    [commit],
  );

  const tick = useCallback(
    (minutes: number) => {
      commit(advance(worldRef.current, minutes));
      idleMinutes.current += minutes;
      if (userId && idleMinutes.current >= config.sessionMinutes) {
        setUserId(null);
        setSessionEnded(true);
        go('login');
      }
    },
    [commit, go, userId],
  );

  const reset = useCallback(() => {
    commit(createWorld());
    setUserId(null);
    setSessionEnded(false);
    armConflict(false);
    go('login');
  }, [commit, go, armConflict]);

  const value: App = {
    world,
    user,
    lang,
    setLang,
    text: texts[lang],
    fmt: formats(lang),
    route,
    go,
    login,
    logout,
    run,
    runOnSlot,
    apply,
    tick,
    armConflict,
    conflictArmed,
    sessionEnded,
    reset,
  };
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useApp(): App {
  const app = useContext(Context);
  if (!app) throw new Error('useApp must be used inside AppProvider');
  return app;
}
