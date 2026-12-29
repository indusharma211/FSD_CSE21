import { useCallback, useEffect, useMemo, useState } from 'react';
import AddNoteForm from './components/AddNoteForm.jsx';
import NoteCard from './components/NoteCard.jsx';
import { IS_DEMO_MODE, createNote, deleteNote, fetchNotes, getDownloadUrl } from './api/notesApi.js';
import { filterNotes } from './utils/filterNotes.js';
import './App.css';

function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState('');

  const loadNotes = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchNotes();
      setNotes(data);
    } catch (err) {
      setError(err.message || 'Unable to load notes');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  const filteredNotes = useMemo(() => filterNotes(notes, search), [notes, search]);

  async function handleCreate(payload) {
    const created = await createNote(payload);
    setNotes(current => [created, ...current]);
  }

  async function handleDelete(note) {
    const confirmed = window.confirm(`Delete "${note.title}" from the notes list?`);
    if (!confirmed) return;

    setDeletingId(note._id);
    setError('');
    try {
      await deleteNote(note._id);
      setNotes(current => current.filter(item => item._id !== note._id));
    } catch (err) {
      setError(err.message || 'Unable to delete note');
    } finally {
      setDeletingId('');
    }
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Campus Notes Hub home">
          <span className="brand-mark" aria-hidden="true">CN</span>
          <span>Campus Notes Hub</span>
        </a>
        <span className="assignment-pill">Assignment 5 · MERN</span>
      </header>

      <main className="dashboard">
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">MongoDB · Express · React · Node</span>
            <h1>Notes that stay organised.</h1>
            <p>
              Browse notes from MongoDB, search across titles and categories, add new records,
              and download the linked PDF in one place.
            </p>
            <div className="hero-stats" aria-label="Notes summary">
              <div className="stat">
                <strong>{notes.length}</strong>
                <span>Total notes</span>
              </div>
              <div className="stat">
                <strong>{new Set(notes.map(note => note.category)).size}</strong>
                <span>Categories</span>
              </div>
              <div className="stat">
                <strong>{filteredNotes.length}</strong>
                <span>Matching search</span>
              </div>
            </div>
            {IS_DEMO_MODE && (
              <p className="demo-note">
                <strong>Live demo mode:</strong> notes are saved in this browser on GitHub Pages.
                Run the Express + MongoDB backend locally for database persistence.
              </p>
            )}
          </div>
        </section>

        <div className="workspace">
          <aside className="sidebar">
            <AddNoteForm onCreate={handleCreate} />
          </aside>

          <section className="notes-panel" aria-live="polite">
            <div className="notes-toolbar">
              <div>
                <span className="eyebrow">Library</span>
                <h2>Available notes</h2>
              </div>
              <div className="search-input-wrap">
                <span className="search-icon" aria-hidden="true">⌕</span>
                <input
                  type="search"
                  aria-label="Search notes"
                  placeholder="Search title, category or file…"
                  value={search}
                  onChange={event => setSearch(event.target.value)}
                />
              </div>
            </div>

            {error && (
              <div className="error-banner" role="alert">
                <span>{error}</span>
                <button type="button" onClick={loadNotes}>
                  Retry
                </button>
              </div>
            )}

            {loading ? (
              <div className="state-panel">
                <div className="loader" aria-hidden="true" />
                <h3>Loading notes…</h3>
                <p>Fetching records from the Campus Notes Hub API.</p>
              </div>
            ) : filteredNotes.length > 0 ? (
              <div className="notes-grid">
                {filteredNotes.map(note => (
                  <NoteCard
                    key={note._id}
                    note={note}
                    downloadUrl={getDownloadUrl(note.fileName)}
                    onDelete={handleDelete}
                    deleting={deletingId === note._id}
                  />
                ))}
              </div>
            ) : (
              <div className="state-panel">
                <div className="state-icon" aria-hidden="true">⌕</div>
                <h3>{notes.length === 0 ? 'No notes yet' : 'No matching notes'}</h3>
                <p>
                  {notes.length === 0
                    ? 'Add the first note using the form to get started.'
                    : `Nothing matches "${search}". Try a different keyword.`}
                </p>
                {search && (
                  <button type="button" className="secondary-button" onClick={() => setSearch('')}>
                    Clear search
                  </button>
                )}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
