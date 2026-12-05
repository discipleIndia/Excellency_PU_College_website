import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="notfound container">
      <b>404</b>
      <h1>Page not found</h1>
      <p style={{ color: 'var(--ink-soft)' }}>The page you are looking for doesn’t exist or has moved.</p>
      <Link to="/" className="btn btn--primary">Back to Home</Link>
    </section>
  );
}
