import { cache } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getNoteBySlug } from '@/lib/data';
import { formatContent } from '@/lib/sanitize';
import { formatDate } from '@/lib/format';

export const revalidate = 60;

const loadNote = cache(getNoteBySlug);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { data: note } = await loadNote(slug);
  if (!note) return { title: 'Article not found' };

  return {
    title: note.title,
    description: note.excerpt || undefined,
    openGraph: { type: 'article', title: note.title, description: note.excerpt || undefined },
  };
}

export default async function NoteArticlePage({ params }) {
  const { slug } = await params;
  const { data: note, error } = await loadNote(slug);

  if (error) throw error; // ditangkap oleh app/(site)/error.jsx
  if (!note) notFound();

  const date = formatDate(note.published_at || note.created_at);
  const html = formatContent(note.content || note.excerpt || '');

  return (
    <main className="article-page">
      <article className="article-container">
        <header className="article-header">
          <div className="article-meta">
            {date && <span>{date}</span>}
            {date && <span className="article-meta-dot" aria-hidden="true"></span>}
            <span>Ardanarx</span>
          </div>

          <h1 className="article-title">{note.title || 'Untitled'}</h1>

          {note.excerpt && <p className="article-excerpt">{note.excerpt}</p>}
        </header>

        {/* HTML sudah disanitasi di server (lib/sanitize.js) */}
        <div className="article-content" dangerouslySetInnerHTML={{ __html: html }} />

        <Link href="/notes" className="article-back">
          ← Back to Notes
        </Link>
      </article>
    </main>
  );
}
