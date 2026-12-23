import { Link } from 'react-router-dom';
import { ReactHeadSafe } from '../../../../src';

export default function NotFound() {
  return (
    <>
      {/* The SPA rewrite answers every URL with 200, so noindex keeps unknown URLs out of search */}
      <ReactHeadSafe
        title="Page not found - React Head Safe"
        robots="noindex"
      />

      <div className="page-container">
        <div className="hero">
          <h1>Page not found</h1>
          <p className="subtitle">
            <Link to="/">Go back to the demo home</Link>
          </p>
        </div>
      </div>
    </>
  );
}
