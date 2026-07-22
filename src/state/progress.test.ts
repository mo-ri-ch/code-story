import { beforeEach, describe, expect, it, vi } from 'vitest';

// The module reads localStorage at import time to seed its in-memory cache,
// so it must be re-imported fresh for every test via vi.resetModules().
async function freshProgressModule() {
  vi.resetModules();
  return import('./progress');
}

beforeEach(() => {
  window.localStorage.clear();
});

describe('progress store', () => {
  it('starts with no camps complete, no badges, and camp 1 unlocked', async () => {
    const { getProgress, isCampUnlocked } = await freshProgressModule();
    const progress = getProgress();
    expect(progress.completedCamps).toEqual([]);
    expect(progress.badges).toEqual([]);
    expect(progress.displayName).toBeNull();
    expect(isCampUnlocked('switch-room')).toBe(true);
    expect(isCampUnlocked('names-for-numbers')).toBe(false);
  });

  it('unlocks the next camp only after the previous one completes', async () => {
    const { markCampComplete, isCampUnlocked, isCampComplete } = await freshProgressModule();
    expect(isCampUnlocked('names-for-numbers')).toBe(false);

    markCampComplete('switch-room');

    expect(isCampComplete('switch-room')).toBe(true);
    expect(isCampUnlocked('names-for-numbers')).toBe(true);
    expect(isCampUnlocked('great-translator')).toBe(false);
  });

  it('awards a badge once and does not duplicate it', async () => {
    const { awardBadge, getProgress } = await freshProgressModule();
    awardBadge('switch-flipper');
    awardBadge('switch-flipper');
    expect(getProgress().badges).toEqual(['switch-flipper']);
  });

  it('persists state across a reload (re-import of the module)', async () => {
    const first = await freshProgressModule();
    first.markCampComplete('switch-room');
    first.awardBadge('switch-flipper');
    first.setDisplayName('Ada');

    const second = await freshProgressModule();
    const progress = second.getProgress();
    expect(progress.completedCamps).toEqual(['switch-room']);
    expect(progress.badges).toEqual(['switch-flipper']);
    expect(progress.displayName).toBe('Ada');
  });

  it('resetProgress clears everything and persists the clear', async () => {
    const first = await freshProgressModule();
    first.markCampComplete('switch-room');
    first.awardBadge('switch-flipper');
    first.resetProgress();

    const second = await freshProgressModule();
    expect(second.getProgress()).toEqual({
      completedCamps: [],
      badges: [],
      displayName: null,
      checkResults: {},
      campTimestamps: {},
    });
  });

  it('ignores malformed localStorage data instead of throwing', async () => {
    window.localStorage.setItem('code-story:progress:v1', '{"not":"valid"}');
    const { getProgress } = await freshProgressModule();
    expect(getProgress()).toEqual({
      completedCamps: [],
      badges: [],
      displayName: null,
      checkResults: {},
      campTimestamps: {},
    });
  });

  it('drops malformed checkResults/campTimestamps but keeps the rest', async () => {
    window.localStorage.setItem(
      'code-story:progress:v1',
      JSON.stringify({
        completedCamps: ['switch-room'],
        badges: ['switch-flipper'],
        displayName: null,
        checkResults: { 'camp3-quiz': true, bogus: 'not-a-bool' },
        campTimestamps: { 'switch-room': { enteredAt: 1, completedAt: 2 }, 'not-a-camp': {} },
      }),
    );
    const { getProgress } = await freshProgressModule();
    expect(getProgress().checkResults).toEqual({ 'camp3-quiz': true });
    expect(getProgress().campTimestamps).toEqual({
      'switch-room': { enteredAt: 1, completedAt: 2 },
    });
  });

  it('records only the first attempt of a quiz/check', async () => {
    const { recordFirstAttempt, getProgress } = await freshProgressModule();
    recordFirstAttempt('camp3-quiz', false);
    recordFirstAttempt('camp3-quiz', true);
    expect(getProgress().checkResults['camp3-quiz']).toBe(false);
  });

  it('records camp entry once and stamps completion time on markCampComplete', async () => {
    const { recordCampEntered, markCampComplete, getProgress } = await freshProgressModule();
    recordCampEntered('switch-room');
    const enteredAt = getProgress().campTimestamps['switch-room']?.enteredAt;
    expect(enteredAt).toBeTypeOf('number');

    recordCampEntered('switch-room');
    expect(getProgress().campTimestamps['switch-room']?.enteredAt).toBe(enteredAt);

    markCampComplete('switch-room');
    const timing = getProgress().campTimestamps['switch-room'];
    expect(timing?.enteredAt).toBe(enteredAt);
    expect(timing?.completedAt).toBeTypeOf('number');
  });

  it('notifies subscribers when state changes', async () => {
    const { subscribe, markCampComplete } = await freshProgressModule();
    const listener = vi.fn();
    const unsubscribe = subscribe(listener);

    markCampComplete('switch-room');
    expect(listener).toHaveBeenCalledTimes(1);

    unsubscribe();
    markCampComplete('names-for-numbers');
    expect(listener).toHaveBeenCalledTimes(1);
  });
});
