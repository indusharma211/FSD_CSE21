const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    category: { type: String, required: true, trim: true, maxlength: 50 },
    description: { type: String, trim: true, maxlength: 500, default: '' },
    fileName: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Note', noteSchema);
