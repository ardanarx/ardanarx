import Link from 'next/link';
import { getPublishedNotes } from '@/lib/data';
import { formatDate } from '@/lib/format';

export const revalidate = 60;
export const metadata = {
  title: 'Notes',
  description: 'Thoughts, experiences, lessons, and things I’m learning along the way.',
};

export default async function NotesPage() {
  const { data: notes, error } = await getPublishedNotes();

  return (
    <main>
      <section className="notes-page">
        <div className="notes-container">
          <header className="notes-header">
            <h1>Notes</h1>
            <p>
              Thoughts, experiences, lessons, and things I’m learning along the way. A collection of
              ideas and stories from the projects I build and the things I explore.
            </p>
          </header>

          <div className="notes-list" id="notesList">
            {error ? (
              <div className="notes-error">Unable to load notes right now. Please try again later.</div>
            ) : notes.length === 0 ? (
              <div className="notes-empty">No published notes yet.</div>
            ) : (
              notes.map((note) => {
                const date = formatDate(note.published_at || note.created_at);
                const card = (
                  <>
                    <div className="note-card-category">Ardanarx Notes</div>
                    <h2>{note.title}</h2>
                    <p>{note.excerpt || 'A note by Ardanarx.'}</p>
                    {date && <span className="note-card-date">{date}</span>}
                    <span className="note-read">Read Note →</span>
                  </>
                );

                return note.slug ? (
                  <Link
                    key={note.id}
                    href={`/notes/${encodeURIComponent(note.slug)}`}
                    className="note-card"
                  >
                    {card}
                  </Link>
                ) : (
                  <div key={note.id} className="note-card">
                    {card}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
