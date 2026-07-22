import { describe, expect, it } from 'vitest';
import { bitsToChar, bitsToSwitches, charToBits, switchesToBits } from './binary';

describe('switchesToBits / bitsToSwitches', () => {
  it('round-trips a switch pattern through a bit string', () => {
    const switches = [false, true, false, false, true, false, false, false];
    const bits = switchesToBits(switches);
    expect(bits).toBe('01001000');
    expect(bitsToSwitches(bits)).toEqual(switches);
  });

  it('rejects malformed bit strings', () => {
    expect(() => bitsToSwitches('0100100')).toThrow();
    expect(() => bitsToSwitches('0100100x')).toThrow();
  });
});

describe('bitsToChar / charToBits', () => {
  it('matches the real ASCII table for H and I', () => {
    expect(bitsToChar('01001000')).toBe('H');
    expect(bitsToChar('01001001')).toBe('I');
    expect(charToBits('H')).toBe('01001000');
    expect(charToBits('I')).toBe('01001001');
  });

  it('returns null for control characters and out-of-range bytes', () => {
    expect(bitsToChar('00000000')).toBeNull();
    expect(bitsToChar('11111111')).toBeNull();
  });

  it('throws when encoding a non-printable-ASCII character', () => {
    expect(() => charToBits('\n')).toThrow();
  });
});
