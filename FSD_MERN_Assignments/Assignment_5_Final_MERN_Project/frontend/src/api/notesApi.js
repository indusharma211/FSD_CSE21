const configuredBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';
export const API_BASE = configuredBase.replace(/\/$/, '');

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, options);
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message || `Request failed with status ${response.status}`);
  }

  return data;
}

export function fetchNotes() {
  return request('/api/notes');
}

export function createNote(note) {
  return request('/api/notes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(note)
  });
}

export function deleteNote(id) {
  return request(`/api/notes/${encodeURIComponent(id)}`, {
    method: 'DELETE'
  });
}

export function getDownloadUrl(fileName) {
  return `${API_BASE}/files/${encodeURIComponent(fileName)}`;
}
