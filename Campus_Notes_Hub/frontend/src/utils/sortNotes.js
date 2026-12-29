export function sortNotes(notes, sortBy = 'newest') {
  const sorted = [...notes];

  if (sortBy === 'title') {
    return sorted.sort((a, b) => a.title.localeCompare(b.title));
  }

  if (sortBy === 'oldest') {
    return sorted.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  }

  return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}
