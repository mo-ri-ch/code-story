import { lazy, Suspense, useState, type ComponentType } from 'react';
import { ComingSoon } from './camps/ComingSoon';
import { Certificate } from './components/Certificate';
import { TimelineMountain } from './components/TimelineMountain';
import { recordCampEntered, resetProgress } from './state/progress';
import type { CampId } from './state/campOrder';
import styles from './App.module.css';

type Route =
  { screen: 'mountain' } | { screen: 'camp'; campId: CampId } | { screen: 'certificate' };

interface CampComponentProps {
  onExit: () => void;
}

// Lazy-loaded so each camp is its own bundle chunk, fetched only when a
// learner actually reaches it — Camp 9's code shouldn't cost Camp 1's load
// time (PRD §8: initial load under 3s on school Wi-Fi).
const Camp1 = lazy(() =>
  import('./camps/camp-1-switch-room/Camp1').then((m) => ({ default: m.Camp1 })),
);
const Camp2 = lazy(() =>
  import('./camps/camp-2-names-for-numbers/Camp2').then((m) => ({ default: m.Camp2 })),
);
const Camp3 = lazy(() =>
  import('./camps/camp-3-great-translator/Camp3').then((m) => ({ default: m.Camp3 })),
);
const Camp4 = lazy(() =>
  import('./camps/camp-4-bootstrap-ladder/Camp4').then((m) => ({ default: m.Camp4 })),
);
const Camp5 = lazy(() =>
  import('./camps/camp-5-run-anywhere/Camp5').then((m) => ({ default: m.Camp5 })),
);
const Camp6 = lazy(() =>
  import('./camps/camp-6-live-performer/Camp6').then((m) => ({ default: m.Camp6 })),
);
const Camp7 = lazy(() =>
  import('./camps/camp-7-family-tree/Camp7').then((m) => ({ default: m.Camp7 })),
);
const Camp8 = lazy(() =>
  import('./camps/camp-8-computers-talking/Camp8').then((m) => ({ default: m.Camp8 })),
);
const Camp9 = lazy(() =>
  import('./camps/camp-9-new-helper/Camp9').then((m) => ({ default: m.Camp9 })),
);

/** Every camp except the last, which needs an extra prop (see below) and is
 * rendered separately. */
const CAMP_COMPONENTS: Partial<Record<CampId, ComponentType<CampComponentProps>>> = {
  'switch-room': Camp1,
  'names-for-numbers': Camp2,
  'great-translator': Camp3,
  'bootstrap-ladder': Camp4,
  'run-anywhere': Camp5,
  'live-performer': Camp6,
  'family-tree': Camp7,
  'computers-talking': Camp8,
};

function App() {
  const [route, setRoute] = useState<Route>({ screen: 'mountain' });

  function enterCamp(campId: CampId) {
    recordCampEntered(campId);
    setRoute({ screen: 'camp', campId });
  }

  function backToMountain() {
    setRoute({ screen: 'mountain' });
  }

  return (
    <main className={styles.app}>
      <header className={styles.header}>
        <h1>Code Story</h1>
        <button type="button" className={styles.reset} onClick={() => resetProgress()}>
          Reset journey
        </button>
      </header>

      {route.screen === 'mountain' && <TimelineMountain onEnterCamp={enterCamp} />}

      {route.screen === 'certificate' && <Certificate onBackToMountain={backToMountain} />}

      {route.screen === 'camp' && (
        <Suspense fallback={<p role="status">Loading camp…</p>}>
          {(() => {
            if (route.campId === 'new-helper') {
              return (
                <Camp9
                  onExit={backToMountain}
                  onJourneyComplete={() => setRoute({ screen: 'certificate' })}
                />
              );
            }
            const CampComponent = CAMP_COMPONENTS[route.campId];
            return CampComponent ? (
              <CampComponent onExit={backToMountain} />
            ) : (
              <ComingSoon campId={route.campId} onExit={backToMountain} />
            );
          })()}
        </Suspense>
      )}
    </main>
  );
}

export default App;
