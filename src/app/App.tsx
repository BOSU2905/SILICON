import { Suspense, lazy } from 'react';
import { OpeningExperience } from '../features/opening/OpeningExperience';

const ChapterFourPrototypeFoundation = lazy(
  () => import('../features/chapterFourPrototype/ChapterFourPrototypeFoundation'),
);

function isPrototype04abRoute(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  const params = new URLSearchParams(window.location.search);
  return params.get('prototype') === '04ab' || window.location.hash === '#prototype-04ab';
}

export function App() {
  if (isPrototype04abRoute()) {
    return (
      <Suspense fallback={null}>
        <ChapterFourPrototypeFoundation />
      </Suspense>
    );
  }

  return <OpeningExperience />;
}
