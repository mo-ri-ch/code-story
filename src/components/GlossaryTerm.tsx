import { useId } from 'react';
import { GLOSSARY, type GlossaryId } from '../content/glossary';
import styles from './GlossaryTerm.module.css';

interface GlossaryTermProps {
  id: GlossaryId;
  /** Text to show inline; defaults to the glossary's canonical term label. */
  children?: string;
}

/**
 * Any technical term, tappable anywhere, opens a one-line definition +
 * analogy (PRD §6). Uses the native Popover API so open/close, light-dismiss
 * (click outside, Escape) and layering are handled by the browser for free.
 */
export function GlossaryTerm({ id, children }: GlossaryTermProps) {
  const popoverId = useId();
  const entry = GLOSSARY[id];

  return (
    <>
      <button type="button" popoverTarget={popoverId} className={styles.term}>
        {children ?? entry.term}
      </button>
      <div id={popoverId} popover="auto" role="tooltip" className={styles.definition}>
        <strong>{entry.term}</strong>
        <p>{entry.definition}</p>
      </div>
    </>
  );
}
