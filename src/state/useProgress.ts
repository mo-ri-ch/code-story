import { useSyncExternalStore } from 'react';
import { getProgress, subscribe, type ProgressState } from './progress';

/** Reactive read of the progress store — re-renders on any progress change. */
export function useProgress(): ProgressState {
  return useSyncExternalStore(subscribe, getProgress, getProgress);
}
