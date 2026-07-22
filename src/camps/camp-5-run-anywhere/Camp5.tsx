import { useState } from 'react';
import { Guide } from '../../components/Guide';
import { GlossaryTerm } from '../../components/GlossaryTerm';
import {
  CAMP5_CONTENT,
  DEVICES,
  RAW_MACHINE_CODE_TARGET,
  type DeviceMeta,
} from '../../content/camp5';
import { useAutoFocus } from '../../lib/useAutoFocus';
import { awardBadge, markCampComplete } from '../../state/progress';
import styles from './Camp5.module.css';

type Stage =
  'intro' | 'bytecode-lab' | 'bytecode-success' | 'contrast-intro' | 'contrast-lab' | 'outro';

const JAVA_SNIPPET = 'System.out.println("Hello!");';

interface Camp5Props {
  onExit: () => void;
}

export function Camp5({ onExit }: Camp5Props) {
  const [stage, setStage] = useState<Stage>('intro');
  const [compiled, setCompiled] = useState(false);
  const [delivered, setDelivered] = useState<Record<DeviceMeta['id'], boolean>>({
    pc: false,
    mac: false,
    phone: false,
  });
  const [contrastResult, setContrastResult] = useState<
    Partial<Record<DeviceMeta['id'], 'ok' | 'error'>>
  >({});

  const allDelivered = DEVICES.every((d) => delivered[d.id]);
  const allAttempted = DEVICES.every((d) => contrastResult[d.id] !== undefined);
  const headingRef = useAutoFocus<HTMLHeadingElement>();

  function sendBytecode(deviceId: DeviceMeta['id']) {
    setDelivered((prev) => ({ ...prev, [deviceId]: true }));
  }

  function sendRawMachineCode(deviceId: DeviceMeta['id']) {
    setContrastResult((prev) => ({
      ...prev,
      [deviceId]: deviceId === RAW_MACHINE_CODE_TARGET ? 'ok' : 'error',
    }));
  }

  function handleFinish() {
    markCampComplete('run-anywhere');
    awardBadge('world-traveler');
    onExit();
  }

  return (
    <section aria-label="Camp 5: Run Anywhere">
      <button type="button" className={styles.back} onClick={onExit}>
        ← Back to mountain
      </button>
      <h2 ref={headingRef} tabIndex={-1}>
        Run Anywhere
      </h2>
      <div className={styles.intro}>
        1995 · <GlossaryTerm id="bytecode" /> · <GlossaryTerm id="virtual-machine" />
      </div>

      {stage === 'intro' && (
        <Guide beats={CAMP5_CONTENT.intro} onComplete={() => setStage('bytecode-lab')} />
      )}

      {stage === 'bytecode-lab' && (
        <>
          <p className={styles.beat}>🤖 {CAMP5_CONTENT.bytecodeIntro.join(' ')}</p>
          <pre className={styles.code}>{JAVA_SNIPPET}</pre>

          {!compiled ? (
            <button type="button" onClick={() => setCompiled(true)}>
              Compile to bytecode
            </button>
          ) : (
            <>
              <p className={styles.capsule} aria-label="Bytecode capsule ready to send">
                📦 Bytecode capsule ready
              </p>
              <div className={styles.devices}>
                {DEVICES.map((device) => (
                  <div key={device.id} className={styles.device}>
                    <p className={styles.deviceName}>
                      <span aria-hidden="true">{device.icon}</span> {device.name}
                    </p>
                    {delivered[device.id] ? (
                      <>
                        <pre className={styles.nativeCode}>{device.nativeCode}</pre>
                        <p className={styles.printed}>Prints: "Hello!"</p>
                      </>
                    ) : (
                      <button type="button" onClick={() => sendBytecode(device.id)}>
                        Send capsule
                      </button>
                    )}
                  </div>
                ))}
              </div>
              {allDelivered && (
                <button type="button" onClick={() => setStage('bytecode-success')}>
                  Continue
                </button>
              )}
            </>
          )}
        </>
      )}

      {stage === 'bytecode-success' && (
        <Guide
          beats={CAMP5_CONTENT.bytecodeSuccess}
          onComplete={() => setStage('contrast-intro')}
        />
      )}

      {stage === 'contrast-intro' && (
        <Guide beats={CAMP5_CONTENT.contrastIntro} onComplete={() => setStage('contrast-lab')} />
      )}

      {stage === 'contrast-lab' && (
        <>
          <p className={styles.beat}>Try sending the raw machine-code file to each device.</p>
          <div className={styles.devices}>
            {DEVICES.map((device) => {
              const result = contrastResult[device.id];
              return (
                <div key={device.id} className={styles.device}>
                  <p className={styles.deviceName}>
                    <span aria-hidden="true">{device.icon}</span> {device.name}
                  </p>
                  {result === undefined && (
                    <button type="button" onClick={() => sendRawMachineCode(device.id)}>
                      Send raw machine code
                    </button>
                  )}
                  {result === 'ok' && <p className={styles.printed}>Prints: "Hello!"</p>}
                  {result === 'error' && (
                    <p role="alert" className={styles.error}>
                      Error: this file doesn't match this device's chip.
                    </p>
                  )}
                </div>
              );
            })}
          </div>
          {allAttempted && (
            <button type="button" onClick={() => setStage('outro')}>
              Continue
            </button>
          )}
        </>
      )}

      {stage === 'outro' && <Guide beats={CAMP5_CONTENT.outro} onComplete={handleFinish} />}
    </section>
  );
}
