/** Guide (Bit) dialogue and device data for Camp 5 — Run Anywhere. */
export const CAMP5_CONTENT = {
  intro: [
    'Different chips speak different machine codes.',
    "Java's trick: compile once into bytecode for an imaginary computer.",
    'Any real device with that imaginary computer installed — the JVM — can run it.',
  ],
  bytecodeIntro: ['Press Compile, then send the SAME capsule to all three devices.'],
  bytecodeSuccess: [
    'Same capsule, three different devices, three "Hello!"s.',
    "That's write once, run anywhere.",
  ],
  contrastIntro: [
    'Now try sending raw machine code instead of bytecode.',
    'This file was only built for one specific chip.',
  ],
  outro: [
    'You just saw why Java compiles to bytecode, not machine code.',
    'Badge earned: World Traveler!',
  ],
} as const;

export interface DeviceMeta {
  id: 'pc' | 'mac' | 'phone';
  name: string;
  icon: string;
  nativeCode: string;
}

export const DEVICES: readonly DeviceMeta[] = [
  { id: 'pc', name: 'PC', icon: '🖥️', nativeCode: '8B 45 F8  89 45 FC  C7 45 F0 01 00 00 00' },
  { id: 'mac', name: 'Mac', icon: '💻', nativeCode: 'STP X29, X30  MOV W0, #1  BL _printf' },
  { id: 'phone', name: 'Phone', icon: '📱', nativeCode: 'MOV R0, #1  LDR R1, =msg  BL puts' },
];

/** The raw machine-code file in the contrast mode was only built for this device. */
export const RAW_MACHINE_CODE_TARGET: DeviceMeta['id'] = 'pc';
