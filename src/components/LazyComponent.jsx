import { lazy, Suspense } from 'react';

const HeavyComponent = lazy(() =>
  new Promise(resolve => {
    setTimeout(() => {
      resolve(
        Promise.resolve({
          default: () => (
            <div>
              <h3>Heavy Component Loaded!</h3>
              <p>This component was loaded lazily after 2 seconds.</p>
            </div>
          )
        })
      );
    }, 2000);
  })
);

function LazyComponent() {
  return (
    <div className="component-card">
      <h2>19. Lazy Loading & Suspense</h2>

      <Suspense fallback={<p>Loading component...</p>}>
        <HeavyComponent />
      </Suspense>

      <p className="small-text">Lazy loading improves performance by splitting code!</p>
    </div>
  );
}

export default LazyComponent;