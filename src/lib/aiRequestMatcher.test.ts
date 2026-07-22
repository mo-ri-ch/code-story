import { describe, expect, it } from 'vitest';
import { matchRequestToTarget } from './aiRequestMatcher';

describe('matchRequestToTarget', () => {
  it('matches a request mentioning a known target count', () => {
    expect(matchRequestToTarget('Make the robot count from 1 to 3.')).toBe(3);
    expect(matchRequestToTarget('count to 5 please')).toBe(5);
  });

  it('falls back to the default example for unrecognized text', () => {
    expect(matchRequestToTarget('do a backflip')).toBe(5);
    expect(matchRequestToTarget('')).toBe(5);
  });
});
