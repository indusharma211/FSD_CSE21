import { sampleNotes } from '../data/sampleNotes.js';

const configuredBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';
export const API_BASE = configuredBase.replace(/\/$/, '');
export const IS_DEMO_MODE = import.meta.env.PROD && !import.meta.env.VITE_API_URL;

const STORAGE_KEY = 'campus-notes-hub-demo-notes-v1';
const ALLOWED_FILES = ['FSD-Node.pdf', 'React-Notes.pdf', 'JavaScript-Notes.pdf'];

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, options);
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message || `Request failed with status ${response.status}`);
  }

  return data;
}

function cloneSampleNotes() {
  return sampleNotes.map(note => ({ ...note }));
}

function readDemoNotes() {
  if (typeof window === 'undefined') {
    return cloneSampleNotes();
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === null) {
      const initial = cloneSampleNotes();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }

    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : cloneSampleNotes();
  } catch {
    return cloneSampleNotes();
  }
}

function writeDemoNotes(notes) {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch {
    // Storage can be unavailable in private browsing; the demo still works for the session.
  }
}

export async function fetchNotes() {
  if (IS_DEMO_MODE) {
    return readDemoNotes();
  }

  return request('/api/notes');
}

export async function createNote(note) {
  if (IS_DEMO_MODE) {
    const title = String(note.title || '').trim();
    const category = String(note.category || '').trim();
    const description = String(note.description || '').trim();
    const fileName = String(note.fileName || '').trim();

    if (!title) throw new Error('Title is required');
    if (!category) throw new Error('Category is required');
    if (!ALLOWED_FILES.includes(fileName)) {
      throw new Error('Selected PDF file does not exist on the server');
    }

    const created = {
      _id: `demo-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title,
      category,
      description,
      fileName,
      createdAt: new Date().toISOString()
    };

    writeDemoNotes([created, ...readDemoNotes()]);
    return created;
  }

  return request('/api/notes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(note)
  });
}

export async function deleteNote(id) {
  if (IS_DEMO_MODE) {
    writeDemoNotes(readDemoNotes().filter(note => note._id !== id));
    return { message: 'Note deleted successfully' };
  }

  return request(`/api/notes/${encodeURIComponent(id)}`, {
    method: 'DELETE'
  });
}

export function getDownloadUrl(fileName) {
  if (IS_DEMO_MODE) {
    return `${import.meta.env.BASE_URL}files/${encodeURIComponent(fileName)}`;
  }

  return `${API_BASE}/files/${encodeURIComponent(fileName)}`;
}
