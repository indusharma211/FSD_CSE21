require('dotenv').config();
const Note = require('../models/Note');

const sampleNotes = [
  {
    title: 'FSD Node.js Notes',
    category: 'Backend',
    description: 'Express, MongoDB, Mongoose, REST APIs and environment configuration.',
    fileName: 'FSD-Node.pdf'
  },
  {
    title: 'React Notes',
    category: 'Frontend',
    description: 'Components, props, state, list rendering and Vite fundamentals.',
    fileName: 'React-Notes.pdf'
  },
  {
    title: 'JavaScript Notes',
    category: 'Language',
    description: 'Scoping, arrow functions, array methods, async/await and ES modules.',
    fileName: 'JavaScript-Notes.pdf'
  }
];

async function seedNotes() {
  await Note.deleteMany({});
  const inserted = await Note.insertMany(sampleNotes);
  return inserted.length;
}

async function seedIfEmpty() {
  const count = await Note.countDocuments();
  if (count > 0) {
    return 0;
  }
  return seedNotes();
}

async function runSeedCli() {
  const mongoose = require('mongoose');
  const connectDB = require('../config/db');

  await connectDB();
  const count = await seedNotes();
  console.log(`Seeded ${count} sample notes`);
  await mongoose.disconnect();
}

if (require.main === module) {
  runSeedCli().catch(err => {
    console.error('Seeding failed:', err.message);
    process.exit(1);
  });
}

module.exports = { sampleNotes, seedNotes, seedIfEmpty };
