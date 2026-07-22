import { describe, expect, it } from 'vitest';
import { EGG_MISSION_LAYOUT, runProgram, type Instruction } from './robotProgram';

describe('runProgram', () => {
  it('delivers the egg with the intended 6-instruction solution', () => {
    const program: Instruction[] = [
      'MOV_RIGHT',
      'MOV_RIGHT',
      'GRAB',
      'MOV_DOWN',
      'MOV_DOWN',
      'DROP',
    ];
    const history = runProgram(program, EGG_MISSION_LAYOUT);
    const final = history[history.length - 1];
    expect(final.eggDelivered).toBe(true);
    expect(final.holdingEgg).toBe(false);
  });

  it('does not deliver the egg if the program never visits the bowl', () => {
    const program: Instruction[] = ['MOV_RIGHT', 'MOV_RIGHT', 'GRAB'];
    const history = runProgram(program, EGG_MISSION_LAYOUT);
    expect(history[history.length - 1].eggDelivered).toBe(false);
  });

  it('treats an out-of-place GRAB as a no-op instead of an error', () => {
    const program: Instruction[] = ['GRAB', 'GRAB', 'MOV_RIGHT'];
    const history = runProgram(program, EGG_MISSION_LAYOUT);
    const final = history[history.length - 1];
    expect(final.holdingEgg).toBe(false);
    expect(final.position).toEqual({ row: 0, col: 1 });
  });

  it('treats a DROP away from the bowl as a no-op, keeping the egg held', () => {
    const program: Instruction[] = ['MOV_RIGHT', 'MOV_RIGHT', 'GRAB', 'DROP'];
    const history = runProgram(program, EGG_MISSION_LAYOUT);
    const final = history[history.length - 1];
    expect(final.holdingEgg).toBe(true);
    expect(final.eggDelivered).toBe(false);
  });

  it('clamps movement at the grid edges instead of wrapping or erroring', () => {
    const program: Instruction[] = ['MOV_UP', 'MOV_LEFT'];
    const history = runProgram(program, EGG_MISSION_LAYOUT);
    expect(history[history.length - 1].position).toEqual({ row: 0, col: 0 });
  });
});
