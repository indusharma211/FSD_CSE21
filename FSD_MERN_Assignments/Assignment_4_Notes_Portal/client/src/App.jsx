import { useMemo, useState } from 'react';
import NoteCard from './components/NoteCard.jsx';
import { notes } from './data/notes.js';
import { filterNotes } from './utils/filterNotes.js';
import './App.css';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function App() {
  const [search, setSearch] = useState('');
  const filteredNotes = useMemo(() => filterNotes(notes, search), [search]);

  return (
    <main className="portal-shell">
      <header className="portal-hero">
        <div className="hero-copy">
          <span className="eyebrow">FSD MERN Assignment 4</span>
          <h1>FSD Notes Portal</h1>
          <p>
            Search the available PDF notes by file name and download the resource you need.
          </p>
        </div>

        <div className="search-panel">
          <label htmlFor="notes-search">Search notes</label>
          <div className="search-input-wrap">
            <span className="search-icon" aria-hidden="true">⌕</span>
            <input
              id="notes-search"
              type="search"
              placeholder="Search by file name, e.g. React"
              value={search}
              onChange={event => setSearch(event.target.value)}
              autoComplete="off"
            />
            {search && (
              <button
                type="button"
                className="clear-search"
                onClick={() => setSearch('')}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>
          <p className="search-hint">
            Showing {filteredNotes.length} of {notes.length} notes
          </p>
        </div>
      </header>

      <section className="notes-section" aria-live="polite">
        {filteredNotes.length > 0 ? (
          <div className="notes-grid">
            {filteredNotes.map(note => (
              <NoteCard
                key={note.fileName}
                note={note}
                downloadUrl={`${API_BASE}/files/${encodeURIComponent(note.fileName)}`}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon" aria-hidden="true">⌕</div>
            <h2>No notes found</h2>
            <p>No file name matches “{search}”. Try a different search term.</p>
            <button type="button" onClick={() => setSearch('')}>
              Clear search
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
