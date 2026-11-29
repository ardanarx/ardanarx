'use client';

import Link from 'next/link';

export default function Error({ reset }) {
  return (
    <main className="article-page">
      <div className="article-container">
        <header className="article-header">
          <h1 className="article-title">Something went wrong</h1>
          <p className="article-excerpt">We couldn’t load this page. Please try again in a moment.</p>
        </header>
        <button
          type="button"
          className="article-back article-back-button"
          onClick={() => reset()}
        >
          Try again
        </button>
        <Link href="/" className="article-back">
          ← Back to Home
        </Link>
      </div>
    </main>
  );
}
