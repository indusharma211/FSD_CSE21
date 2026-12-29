export function filterNotes(notes, searchTerm) {
  const query = searchTerm.trim().toLowerCase();

  if (!query) {
    return notes;
  }

  return notes.filter(note => note.fileName.toLowerCase().includes(query));
}
