import { Link, useLocation, useRouteError } from 'react-router-dom';

// Shown for unknown URLs and for route errors
export default function NotFound() {
  const { pathname } = useLocation();
  const error = useRouteError();
  return (
    <section>
      <h1>{error ? 'Something went wrong' : '404: Page not found'}</h1>
      <p>{error ? error.statusText || error.message : `No page exists at "${pathname}".`}</p>
      <Link to="/">Back to Home</Link>
    </section>
  );
}
