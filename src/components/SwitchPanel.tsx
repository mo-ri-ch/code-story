import { useRef, useState } from 'react';
import styles from './SwitchPanel.module.css';

interface SwitchPanelProps {
  value: readonly boolean[];
  onChange: (next: boolean[]) => void;
  /** Accessible label for the whole group of switches. */
  label: string;
}

/** A row of on/off toggle switches (PRD Camp 1). Fully keyboard-operable:
 * Tab/Shift+Tab into the group, arrow keys move between switches, Space or
 * Enter toggles the focused one — no drag, no mouse-only path. */
export function SwitchPanel({ value, onChange, label }: SwitchPanelProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function focusIndex(index: number) {
    setActiveIndex(index);
    refs.current[index]?.focus();
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = value.length - 1;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      focusIndex(index === last ? 0 : index + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      focusIndex(index === 0 ? last : index - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      focusIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      focusIndex(last);
    }
  }

  function toggle(index: number) {
    const next = value.slice();
    next[index] = !next[index];
    onChange(next);
  }

  return (
    <div className={styles.panel} role="group" aria-label={label}>
      {value.map((on, index) => (
        <button
          key={index}
          ref={(el) => {
            refs.current[index] = el;
          }}
          type="button"
          role="switch"
          aria-checked={on}
          aria-label={`Switch ${index + 1}, currently ${on ? 'on, 1' : 'off, 0'}`}
          tabIndex={index === activeIndex ? 0 : -1}
          className={on ? styles.switchOn : styles.switchOff}
          onClick={() => toggle(index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          onFocus={() => setActiveIndex(index)}
        >
          {on ? '1' : '0'}
        </button>
      ))}
    </div>
  );
}
