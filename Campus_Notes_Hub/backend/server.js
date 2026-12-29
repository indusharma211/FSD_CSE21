require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');
const { seedIfEmpty } = require('./seed/seedNotes');

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await connectDB();
    const seeded = await seedIfEmpty();
    if (seeded > 0) {
      console.log(`Seeded ${seeded} sample notes into an empty database`);
    }

    app.listen(PORT, () => {
      console.log(`Campus Notes Hub API running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
}

startServer();
