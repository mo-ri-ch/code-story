import { useEffect, useRef } from 'react';

/** Moves keyboard/screen-reader focus to the returned element on mount.
 * Attach to a view's heading so navigating mountain <-> camp <-> stage
 * gives keyboard and screen-reader users an orientation cue — React doesn't
 * manage focus across view changes on its own. */
export function useAutoFocus<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    ref.current?.focus();
  }, []);
  return ref;
}
