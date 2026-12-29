export function filterNotes(notes, searchTerm, category = 'All') {
  const query = searchTerm.trim().toLowerCase();
  const activeCategory = category || 'All';

  return notes.filter(note => {
    const matchesCategory = activeCategory === 'All' || note.category === activeCategory;
    if (!matchesCategory) return false;

    if (!query) return true;

    return [note.title, note.category, note.description, note.fileName]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
      .includes(query);
  });
}
