const express = require('express');
const path = require('path');

const router = express.Router();
const FILES_DIR = path.join(__dirname, '..', 'files');

router.get('/:file', (req, res) => {
  const fileName = path.basename(req.params.file);
  const filePath = path.join(FILES_DIR, fileName);

  res.download(filePath, err => {
    if (err && !res.headersSent) {
      res.status(404).send('File not found');
    }
  });
});

module.exports = router;
