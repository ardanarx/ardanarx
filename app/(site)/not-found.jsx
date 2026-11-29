import Link from 'next/link';

export const metadata = { title: 'Not found' };

export default function NotFound() {
  return (
    <main className="article-page">
      <div className="article-container">
        <header className="article-header">
          <h1 className="article-title">Page not found</h1>
          <p className="article-excerpt">
            Sorry, the page you’re looking for does not exist or is not published.
          </p>
        </header>
        <Link href="/" className="article-back">
          ← Back to Home
        </Link>
      </div>
    </main>
  );
}
