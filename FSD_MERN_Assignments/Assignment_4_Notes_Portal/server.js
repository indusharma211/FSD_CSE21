const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const FILES_DIR = path.join(__dirname, 'files');

app.use(cors());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'notes-portal' });
});

app.get('/files/:file', (req, res) => {
  const fileName = path.basename(req.params.file);
  const filePath = path.join(FILES_DIR, fileName);

  res.download(filePath, err => {
    if (err && !res.headersSent) {
      res.status(404).send('File not found');
    }
  });
});

app.listen(PORT, () => {
  console.log(`Notes Portal server running on http://localhost:${PORT}`);
});
