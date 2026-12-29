import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import AddNoteForm from './components/AddNoteForm.jsx';
import NoteCard from './components/NoteCard.jsx';
import { createNote, deleteNote, fetchNotes, getDownloadUrl } from './api/notesApi.js';
import { filterNotes } from './utils/filterNotes.js';
import { sortNotes } from './utils/sortNotes.js';
import './App.css';

const THEME_KEY = 'campus-notes-hub-theme';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'title', label: 'Title A–Z' }
];

function getInitialTheme() {
  if (typeof document !== 'undefined' && document.documentElement.dataset.theme) {
    return document.documentElement.dataset.theme;
  }

  if (typeof window === 'undefined') return 'light';

  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore unavailable storage and fall back to the system preference.
  }

  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState('');
  const [theme, setTheme] = useState(getInitialTheme);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Theme still applies for the current page even if storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    function handleShortcut(event) {
      const target = event.target;
      const tagName = target?.tagName;
      const isTyping =
        tagName === 'INPUT' ||
        tagName === 'TEXTAREA' ||
        tagName === 'SELECT' ||
        target?.isContentEditable;

      if (event.key === '/' && !isTyping && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    }

    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  useEffect(() => {
    return () => clearTimeout(toastTimer.current);
  }, []);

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

  function showToast(message, tone = 'success') {
    clearTimeout(toastTimer.current);
    setToast({ message, tone });
    toastTimer.current = setTimeout(() => setToast(null), 2800);
  }

  const categories = useMemo(() => {
    const counts = new Map();
    notes.forEach(note => {
      counts.set(note.category, (counts.get(note.category) || 0) + 1);
    });

    return [
      { name: 'All', count: notes.length },
      ...Array.from(counts, ([name, count]) => ({ name, count })).sort((a, b) =>
        a.name.localeCompare(b.name)
      )
    ];
  }, [notes]);

  const filteredNotes = useMemo(
    () => sortNotes(filterNotes(notes, search, category), sortBy),
    [notes, search, category, sortBy]
  );

  const hasActiveFilters = Boolean(search.trim()) || category !== 'All';

  function clearFilters() {
    setSearch('');
    setCategory('All');
  }

  async function handleCreate(payload) {
    const created = await createNote(payload);
    setNotes(current => [created, ...current]);
    clearFilters();
    showToast('Note added to your library');
  }

  async function handleDelete(note) {
    const confirmed = window.confirm(`Delete "${note.title}" from your notes library?`);
    if (!confirmed) return;

    setDeletingId(note._id);
    setError('');
    try {
      await deleteNote(note._id);
      setNotes(current => current.filter(item => item._id !== note._id));
      showToast('Note removed from your library');
    } catch (err) {
      const message = err.message || 'Unable to delete note';
      setError(message);
      showToast(message, 'error');
    } finally {
      setDeletingId('');
    }
  }

  function toggleTheme() {
    setTheme(current => (current === 'dark' ? 'light' : 'dark'));
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href={import.meta.env.BASE_URL} aria-label="Campus Notes Hub home">
          <span className="brand-mark" aria-hidden="true">CN</span>
          <span>Campus Notes Hub</span>
        </a>

        <div className="topbar-actions">
          <span className="assignment-pill">Assignment 5 · MERN</span>
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'day' : 'night'} mode`}
            aria-pressed={theme === 'dark'}
          >
            <span className="theme-icon" aria-hidden="true">
              {theme === 'dark' ? '☀️' : '🌙'}
            </span>
            <span className="theme-label">{theme === 'dark' ? 'Day mode' : 'Night mode'}</span>
          </button>
        </div>
      </header>

      <main className="dashboard">
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">MongoDB · Express · React · Node</span>
            <h1>Notes that stay organised.</h1>
            <p>
              Browse notes from your library, search across titles and categories, add new
              records, and download the linked PDF in one place.
            </p>
            <div className="hero-stats" aria-label="Notes summary">
              <div className="stat">
                <strong>{notes.length}</strong>
                <span>Total notes</span>
              </div>
              <div className="stat">
                <strong>{Math.max(categories.length - 1, 0)}</strong>
                <span>Categories</span>
              </div>
              <div className="stat">
                <strong>{filteredNotes.length}</strong>
                <span>Showing now</span>
              </div>
            </div>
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
              <div className="toolbar-controls">
                <div className="search-input-wrap">
                  <span className="search-icon" aria-hidden="true">⌕</span>
                  <input
                    ref={searchInputRef}
                    type="search"
                    aria-label="Search notes"
                    placeholder="Search title, category or file…"
                    value={search}
                    onChange={event => setSearch(event.target.value)}
                  />
                  <kbd className="search-shortcut" aria-hidden="true">/</kbd>
                </div>
                <select
                  className="sort-select"
                  aria-label="Sort notes"
                  value={sortBy}
                  onChange={event => setSortBy(event.target.value)}
                >
                  {SORT_OPTIONS.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="filter-row" role="group" aria-label="Filter notes by category">
              {categories.map(item => (
                <button
                  key={item.name}
                  type="button"
                  className={`filter-chip ${category === item.name ? 'active' : ''}`}
                  onClick={() => setCategory(item.name)}
                  aria-pressed={category === item.name}
                >
                  {item.name}
                  <span>{item.count}</span>
                </button>
              ))}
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
              <>
                <div className="skeleton-grid" aria-hidden="true">
                  {[0, 1, 2].map(item => (
                    <div className="skeleton-card" key={item}>
                      <span className="skeleton-line short" />
                      <span className="skeleton-line title" />
                      <span className="skeleton-line" />
                      <span className="skeleton-line" />
                      <span className="skeleton-line button" />
                    </div>
                  ))}
                </div>
                <p className="sr-only" role="status">Loading notes…</p>
              </>
            ) : filteredNotes.length > 0 ? (
              <div className="notes-grid">
                {filteredNotes.map((note, index) => (
                  <NoteCard
                    key={note._id}
                    note={note}
                    index={index}
                    downloadUrl={getDownloadUrl(note.fileName)}
                    onDelete={handleDelete}
                    deleting={deletingId === note._id}
                  />
                ))}
              </div>
            ) : (
              <div className="state-panel">
                <div className="state-icon" aria-hidden="true">⌕</div>
                <h3>{notes.length === 0 ? 'Your library is empty' : 'No matching notes'}</h3>
                <p>
                  {notes.length === 0
                    ? 'Add the first note using the form to get started.'
                    : 'No notes match your current search or category. Try another keyword or clear the filters.'}
                </p>
                {hasActiveFilters && (
                  <button type="button" className="secondary-button" onClick={clearFilters}>
                    Clear filters
                  </button>
                )}
              </div>
            )}
          </section>
        </div>
      </main>

      {toast && (
        <div className={`toast toast-${toast.tone}`} role="status">
          <span aria-hidden="true">{toast.tone === 'error' ? '!' : '✓'}</span>
          {toast.message}
        </div>
      )}
    </div>
  );
}

export default App;
