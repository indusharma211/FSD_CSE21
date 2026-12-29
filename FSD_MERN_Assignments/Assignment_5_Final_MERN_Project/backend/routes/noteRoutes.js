const express = require('express');
const fs = require('fs');
const path = require('path');
const Note = require('../models/Note');
const { validateNote } = require('../utils/validateNote');

const router = express.Router();
const FILES_DIR = path.join(__dirname, '..', 'files');

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// READ ALL (optional ?search= term)
router.get('/', async (req, res, next) => {
  try {
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    const filter = search
      ? {
          $or: ['title', 'category', 'description', 'fileName'].map(field => ({
            [field]: { $regex: escapeRegex(search), $options: 'i' }
          }))
        }
      : {};

    const notes = await Note.find(filter).sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) {
    next(err);
  }
});

// READ ONE
router.get('/:id', async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }
    res.json(note);
  } catch (err) {
    res.status(400).json({ message: 'Invalid note ID' });
  }
});

// CREATE
router.post('/', async (req, res, next) => {
  const { errors, value } = validateNote(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ message: errors[0], errors });
  }

  if (!fs.existsSync(path.join(FILES_DIR, value.fileName))) {
    return res.status(400).json({ message: 'Selected PDF file does not exist on the server' });
  }

  try {
    const note = await Note.create(value);
    res.status(201).json(note);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    next(err);
  }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);
    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }
    res.json({ message: 'Note deleted successfully' });
  } catch (err) {
    res.status(400).json({ message: 'Invalid note ID' });
  }
});

module.exports = router;
