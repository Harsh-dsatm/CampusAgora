const express = require('express');
const router = express.Router();
const multer = require('multer');
const { parseResume } = require('../controllers/resumeController');

const storage = multer.memoryStorage();
const upload = multer({ 
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }
});

router.post('/upload', (req, res, next) => {
  upload.single('resume')(req, res, (err) => {
    if (err) {
      return res.status(400).json({ error: err.message });
    }
    next();
  });
}, parseResume);

module.exports = router;