const path = require('path');

function validateNote(payload = {}) {
  const errors = [];
  const title = typeof payload.title === 'string' ? payload.title.trim() : '';
  const category = typeof payload.category === 'string' ? payload.category.trim() : '';
  const description = typeof payload.description === 'string' ? payload.description.trim() : '';
  const fileName = typeof payload.fileName === 'string' ? payload.fileName.trim() : '';

  if (!title) errors.push('Title is required');
  if (title.length > 120) errors.push('Title must be 120 characters or fewer');

  if (!category) errors.push('Category is required');
  if (category.length > 50) errors.push('Category must be 50 characters or fewer');

  if (description.length > 500) errors.push('Description must be 500 characters or fewer');

  if (!fileName) {
    errors.push('File name is required');
  } else if (fileName !== path.basename(fileName) || !fileName.toLowerCase().endsWith('.pdf')) {
    errors.push('File name must be a plain PDF file name');
  }

  return {
    errors,
    value: { title, category, description, fileName }
  };
}

module.exports = { validateNote };
