import test from 'node:test';
import assert from 'node:assert/strict';
import { filterNotes } from '../src/utils/filterNotes.js';

const notes = [
  {
    title: 'React Notes',
    category: 'Frontend',
    description: 'Components and hooks',
    fileName: 'React-Notes.pdf'
  },
  {
    title: 'FSD Node.js Notes',
    category: 'Backend',
    description: 'Express and MongoDB',
    fileName: 'FSD-Node.pdf'
  }
];

test('returns all notes for an empty search', () => {
  assert.equal(filterNotes(notes, '').length, 2);
  assert.equal(filterNotes(notes, '   ').length, 2);
});

test('matches title, category, description and file name', () => {
  assert.equal(filterNotes(notes, 'hooks')[0].fileName, 'React-Notes.pdf');
  assert.equal(filterNotes(notes, 'backend')[0].fileName, 'FSD-Node.pdf');
  assert.equal(filterNotes(notes, 'mongo')[0].fileName, 'FSD-Node.pdf');
  assert.equal(filterNotes(notes, 'react-notes.pdf')[0].title, 'React Notes');
});

test('filters by selected category', () => {
  assert.deepEqual(
    filterNotes(notes, '', 'Backend').map(note => note.fileName),
    ['FSD-Node.pdf']
  );
});

test('combines category and search filters', () => {
  assert.equal(filterNotes(notes, 'express', 'Backend').length, 1);
  assert.equal(filterNotes(notes, 'react', 'Backend').length, 0);
});

test('returns an empty array when nothing matches', () => {
  assert.deepEqual(filterNotes(notes, 'python'), []);
});
