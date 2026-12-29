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

module.exports = router;
