import { useApp } from '../../sim/store';

/** Signs in the given user (null signs out, undefined keeps the current one) and opens a route. Used by "Show me" and the tour. */
export function useJump() {
  const { user, login, logout, go } = useApp();
  return (userId: string | null | undefined, route: string) => {
    if (userId === null && user) logout();
    if (userId && user?.id !== userId) login(userId);
    go(route);
  };
}
