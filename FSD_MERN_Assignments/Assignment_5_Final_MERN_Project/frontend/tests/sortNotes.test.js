import test from 'node:test';
import assert from 'node:assert/strict';
import { sortNotes } from '../src/utils/sortNotes.js';

const notes = [
  { title: 'React Notes', createdAt: '2026-12-02T09:00:00.000Z' },
  { title: 'FSD Node.js Notes', createdAt: '2026-12-01T09:00:00.000Z' },
  { title: 'JavaScript Notes', createdAt: '2026-12-03T09:00:00.000Z' }
];

test('sorts newest first by default', () => {
  assert.deepEqual(
    sortNotes(notes).map(note => note.title),
    ['JavaScript Notes', 'React Notes', 'FSD Node.js Notes']
  );
});

test('sorts oldest first', () => {
  assert.deepEqual(
    sortNotes(notes, 'oldest').map(note => note.title),
    ['FSD Node.js Notes', 'React Notes', 'JavaScript Notes']
  );
});

test('sorts by title alphabetically', () => {
  assert.deepEqual(
    sortNotes(notes, 'title').map(note => note.title),
    ['FSD Node.js Notes', 'JavaScript Notes', 'React Notes']
  );
});

test('does not mutate the original notes array', () => {
  const originalOrder = notes.map(note => note.title);
  sortNotes(notes, 'title');
  assert.deepEqual(notes.map(note => note.title), originalOrder);
});
