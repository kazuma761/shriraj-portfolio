import { Link } from 'react-router-dom';
import { TopBar } from '@/components/Nav';
import { usePageTitle } from './usePageTitle';

export default function NotFound() {
  usePageTitle('Not found');
  return (
    <div className="wrap">
      <TopBar />
      <main className="page-title">
        <h1>404</h1>
        <p>This page doesn’t exist.</p>
        <Link className="btn-cream mt-10" to="/">
          Back home <span className="btn-dot" aria-hidden="true">→</span>
        </Link>
      </main>
    </div>
  );
}
