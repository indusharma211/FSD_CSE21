const test = require('node:test');
const assert = require('node:assert/strict');
const { validateNote } = require('../utils/validateNote');

test('accepts and trims a valid note payload', () => {
  const result = validateNote({
    title: '  React Hooks  ',
    category: ' Frontend ',
    description: '  useState and useEffect notes  ',
    fileName: 'React-Notes.pdf'
  });

  assert.deepEqual(result.errors, []);
  assert.deepEqual(result.value, {
    title: 'React Hooks',
    category: 'Frontend',
    description: 'useState and useEffect notes',
    fileName: 'React-Notes.pdf'
  });
});

test('reports missing required fields', () => {
  const result = validateNote({});

  assert.ok(result.errors.includes('Title is required'));
  assert.ok(result.errors.includes('Category is required'));
  assert.ok(result.errors.includes('File name is required'));
});

test('rejects non-PDF file names', () => {
  const result = validateNote({
    title: 'Node Notes',
    category: 'Backend',
    fileName: 'notes.docx'
  });

  assert.ok(result.errors.includes('File name must be a plain PDF file name'));
});

test('rejects path traversal attempts in file names', () => {
  const result = validateNote({
    title: 'Node Notes',
    category: 'Backend',
    fileName: '../FSD-Node.pdf'
  });

  assert.ok(result.errors.includes('File name must be a plain PDF file name'));
});

test('enforces field length limits', () => {
  const result = validateNote({
    title: 'x'.repeat(121),
    category: 'c'.repeat(51),
    description: 'd'.repeat(501),
    fileName: 'FSD-Node.pdf'
  });

  assert.ok(result.errors.includes('Title must be 120 characters or fewer'));
  assert.ok(result.errors.includes('Category must be 50 characters or fewer'));
  assert.ok(result.errors.includes('Description must be 500 characters or fewer'));
});
