/** Pure helpers for byte <-> bits <-> ASCII character conversion. Used by
 * Camp 1's switch panel. Real ASCII, not a made-up code (PRD §12). */

export const BYTE_LENGTH = 8;

/** Array of 8 on/off switches -> the byte string they spell, e.g. "01001000". */
export function switchesToBits(switches: readonly boolean[]): string {
  return switches.map((on) => (on ? '1' : '0')).join('');
}

/** "01001000" -> [false, true, false, ...] (8 entries). Throws on malformed input. */
export function bitsToSwitches(bits: string): boolean[] {
  if (!/^[01]{8}$/.test(bits)) {
    throw new Error(`Expected an 8-bit binary string, got "${bits}"`);
  }
  return bits.split('').map((bit) => bit === '1');
}

/** "01001000" -> "H". Returns null for non-printable / out-of-range bytes. */
export function bitsToChar(bits: string): string | null {
  if (!/^[01]{8}$/.test(bits)) return null;
  const code = parseInt(bits, 2);
  if (code < 32 || code > 126) return null;
  return String.fromCharCode(code);
}

/** "H" -> "01001000". Throws for characters outside printable ASCII. */
export function charToBits(char: string): string {
  const code = char.charCodeAt(0);
  if (char.length !== 1 || code < 32 || code > 126) {
    throw new Error(`"${char}" is outside printable ASCII and can't be encoded`);
  }
  return code.toString(2).padStart(BYTE_LENGTH, '0');
}
