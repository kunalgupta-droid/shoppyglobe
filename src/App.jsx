import { lazy, Suspense } from 'react';
import { Outlet } from 'react-router-dom';

// Header is lazy loaded, like the other components
const Header = lazy(() => import('./components/Header'));

// Common layout: the header stays fixed while <Outlet /> renders the current page
export default function App() {
  return (
    <>
      <Suspense fallback={null}>
        <Header />
      </Suspense>
      <main>
        <Suspense fallback={<p>Loading…</p>}>
          <Outlet />
        </Suspense>
      </main>
    </>
  );
}
