import { Suspense, lazy } from 'react';
import { CustomDotCursor } from '../components/CustomDotCursor';
import { OpeningExperience } from '../features/opening/OpeningExperience';

const ChapterFourPrototypeFoundation = lazy(
  () => import('../features/chapterFourPrototype/ChapterFourPrototypeFoundation'),
);
const ChapterFiveNextFrontier = lazy(
  () => import('../features/chapterFive/ChapterFiveNextFrontier'),
);
const ChapterFiveWorldsStage = lazy(
  () => import('../features/chapterFive3D/ChapterFiveWorldsStage'),
);

function isPrototype04abRoute(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  const params = new URLSearchParams(window.location.search);
  return params.get('prototype') === '04ab' || window.location.hash === '#prototype-04ab';
}

function isPrototype05aRoute(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  const params = new URLSearchParams(window.location.search);
  return params.get('prototype') === '05a' || window.location.hash === '#prototype-05a';
}

function isPrototype05bRoute(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  const params = new URLSearchParams(window.location.search);
  return params.get('prototype') === '05b' || window.location.hash === '#prototype-05b';
}

export function App() {
  return (
    <>
      <CustomDotCursor />
      {isPrototype04abRoute() ? (
        <Suspense fallback={null}>
          <ChapterFourPrototypeFoundation />
        </Suspense>
      ) : isPrototype05aRoute() ? (
        <Suspense fallback={null}>
          <ChapterFiveNextFrontier />
        </Suspense>
      ) : isPrototype05bRoute() ? (
        <Suspense fallback={null}>
          <ChapterFiveWorldsStage />
        </Suspense>
      ) : (
        <OpeningExperience />
      )}
    </>
  );
}
