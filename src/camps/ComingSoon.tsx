import { getCampMeta } from '../content/camps';
import { useAutoFocus } from '../lib/useAutoFocus';
import type { CampId } from '../state/campOrder';

interface ComingSoonProps {
  campId: CampId;
  onExit: () => void;
}

/** Placeholder for camps that don't have real content yet (Phase 2+). */
export function ComingSoon({ campId, onExit }: ComingSoonProps) {
  const meta = getCampMeta(campId);
  const headingRef = useAutoFocus<HTMLHeadingElement>();
  return (
    <section aria-label={`${meta.title} — coming soon`}>
      <button type="button" onClick={onExit}>
        ← Back to mountain
      </button>
      <h2 ref={headingRef} tabIndex={-1}>
        {meta.title}
      </h2>
      <p>This camp is still being built. Check back soon!</p>
    </section>
  );
}
