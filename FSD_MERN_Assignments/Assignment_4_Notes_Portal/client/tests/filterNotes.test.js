import test from 'node:test';
import assert from 'node:assert/strict';
import { filterNotes } from '../src/utils/filterNotes.js';
import { notes } from '../src/data/notes.js';

test('returns every note when the search term is empty', () => {
  assert.equal(filterNotes(notes, '').length, notes.length);
  assert.equal(filterNotes(notes, '   ').length, notes.length);
});

test('filters notes by file name case-insensitively', () => {
  const result = filterNotes(notes, 'react');
  assert.deepEqual(
    result.map(note => note.fileName),
    ['React-Notes.pdf']
  );
});

test('matches partial file names', () => {
  const result = filterNotes(notes, 'notes.pdf');
  assert.equal(result.length, 2);
});

test('returns an empty list when no file matches', () => {
  assert.deepEqual(filterNotes(notes, 'python'), []);
});
