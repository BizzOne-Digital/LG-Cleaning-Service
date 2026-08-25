import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="section not-found">
      <div className="page-width not-found-inner">
        <p className="eyebrow">404 — Page not found</p>
        <h1>This page didn't<br />make the cleaning list.</h1>
        <p className="page-lede">
          The page you are looking for doesn't exist or may have moved.
        </p>
        <div className="center-row">
          <Link href="/" className="button button-primary">Back to Home</Link>
          <Link href="/booking" className="text-link">
            Book Your Cleaning <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </main>
  );
}
