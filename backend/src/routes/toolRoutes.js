const express = require('express');
const router = express.Router();
const multer = require('multer');
const { convertImage, convertPdfToText, downloadVideo } = require('../controllers/toolController');

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Image & PDF Routes (keep these)
router.post('/convert-image', upload.single('image'), convertImage);
router.post('/pdf-to-text', upload.single('file'), convertPdfToText);

// NEW: Video Route (Note: We don't use 'upload' middleware here because we are sending JSON text, not a file)
router.post('/download-video', downloadVideo);

module.exports = router;