import { BADGE_IDS, type BadgeId, CAMP_IDS, type CampId } from './campOrder';

const STORAGE_KEY = 'code-story:progress:v1';

export interface CampTiming {
  enteredAt: number;
  completedAt: number | null;
}

export interface ProgressState {
  completedCamps: CampId[];
  badges: BadgeId[];
  displayName: string | null;
  /** First-attempt correctness for each quiz/check (Camp 3's quiz, Camp 9's
   * bug-spot check, …), keyed by a check id. Only the first attempt is
   * recorded — later retries don't overwrite it (PRD §10 comprehension
   * metric needs first-attempt data specifically). */
  checkResults: Record<string, boolean>;
  /** When each camp was first entered / completed, for session/time metrics
   * (PRD §10 engagement metric). */
  campTimestamps: Partial<Record<CampId, CampTiming>>;
}

function defaultState(): ProgressState {
  return {
    completedCamps: [],
    badges: [],
    displayName: null,
    checkResults: {},
    campTimestamps: {},
  };
}

function isCampId(value: unknown): value is CampId {
  return typeof value === 'string' && (CAMP_IDS as readonly string[]).includes(value);
}

function isBadgeId(value: unknown): value is BadgeId {
  return typeof value === 'string' && (BADGE_IDS as readonly string[]).includes(value);
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Narrows unknown JSON into a valid ProgressState, dropping anything
 * malformed instead of trusting hand-edited or stale localStorage data.
 * `checkResults` / `campTimestamps` default to empty when absent, so saves
 * from before those fields existed still load cleanly. */
function parseProgressState(value: unknown): ProgressState | null {
  if (!isPlainRecord(value)) return null;
  if (!Array.isArray(value.completedCamps) || !Array.isArray(value.badges)) return null;
  if (typeof value.displayName !== 'string' && value.displayName !== null) return null;

  const checkResults: Record<string, boolean> = {};
  if (isPlainRecord(value.checkResults)) {
    for (const [key, result] of Object.entries(value.checkResults)) {
      if (typeof result === 'boolean') checkResults[key] = result;
    }
  }

  const campTimestamps: ProgressState['campTimestamps'] = {};
  if (isPlainRecord(value.campTimestamps)) {
    for (const [key, timing] of Object.entries(value.campTimestamps)) {
      if (
        isCampId(key) &&
        isPlainRecord(timing) &&
        typeof timing.enteredAt === 'number' &&
        (typeof timing.completedAt === 'number' || timing.completedAt === null)
      ) {
        campTimestamps[key] = { enteredAt: timing.enteredAt, completedAt: timing.completedAt };
      }
    }
  }

  return {
    completedCamps: value.completedCamps.filter(isCampId),
    badges: value.badges.filter(isBadgeId),
    displayName: value.displayName,
    checkResults,
    campTimestamps,
  };
}

let storageAvailable = true;

function readStorage(): ProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    return parseProgressState(JSON.parse(raw)) ?? defaultState();
  } catch {
    storageAvailable = false;
    return defaultState();
  }
}

function writeStorage(next: ProgressState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Private browsing / storage disabled: keep going in-memory for this
    // session rather than throwing and breaking the app.
    storageAvailable = false;
  }
}

let state: ProgressState = readStorage();
const listeners = new Set<() => void>();

function setState(next: ProgressState): ProgressState {
  state = next;
  writeStorage(state);
  listeners.forEach((listener) => listener());
  return state;
}

/** Nothing outside this module should touch localStorage directly. */
export function getProgress(): ProgressState {
  return state;
}

export function isStorageAvailable(): boolean {
  return storageAvailable;
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function isCampUnlocked(campId: CampId): boolean {
  const index = CAMP_IDS.indexOf(campId);
  if (index <= 0) return true;
  return state.completedCamps.includes(CAMP_IDS[index - 1]);
}

export function isCampComplete(campId: CampId): boolean {
  return state.completedCamps.includes(campId);
}

/** The first not-yet-completed camp, or the last camp once everything's done. */
export function getCurrentCampId(): CampId {
  return CAMP_IDS.find((id) => !state.completedCamps.includes(id)) ?? CAMP_IDS[CAMP_IDS.length - 1];
}

export function markCampComplete(campId: CampId): ProgressState {
  if (state.completedCamps.includes(campId)) return state;
  const existingTiming = state.campTimestamps[campId];
  return setState({
    ...state,
    completedCamps: [...state.completedCamps, campId],
    campTimestamps: {
      ...state.campTimestamps,
      [campId]: {
        enteredAt: existingTiming?.enteredAt ?? Date.now(),
        completedAt: Date.now(),
      },
    },
  });
}

/** Call once when a learner enters a camp. Only the first entry time is
 * kept — revisiting a completed camp doesn't reset it. */
export function recordCampEntered(campId: CampId): ProgressState {
  if (state.campTimestamps[campId]) return state;
  return setState({
    ...state,
    campTimestamps: {
      ...state.campTimestamps,
      [campId]: { enteredAt: Date.now(), completedAt: null },
    },
  });
}

/** Records whether a quiz/check was answered correctly, but only for the
 * learner's first attempt at it — later retries are ignored (PRD §10 needs
 * first-attempt correctness specifically). */
export function recordFirstAttempt(checkId: string, correct: boolean): ProgressState {
  if (checkId in state.checkResults) return state;
  return setState({ ...state, checkResults: { ...state.checkResults, [checkId]: correct } });
}

export function awardBadge(badgeId: BadgeId): ProgressState {
  if (state.badges.includes(badgeId)) return state;
  return setState({ ...state, badges: [...state.badges, badgeId] });
}

export function setDisplayName(name: string): ProgressState {
  return setState({ ...state, displayName: name });
}

export function resetProgress(): ProgressState {
  return setState(defaultState());
}
