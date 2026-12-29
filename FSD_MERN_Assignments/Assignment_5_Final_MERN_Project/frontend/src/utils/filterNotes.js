export function filterNotes(notes, searchTerm) {
  const query = searchTerm.trim().toLowerCase();

  if (!query) {
    return notes;
  }

  return notes.filter(note =>
    [note.title, note.category, note.description, note.fileName]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
      .includes(query)
  );
}
