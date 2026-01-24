const express = require('express');
const router = express.Router();
const multer = require('multer');
// Import both functions now
const { convertImage, convertPdfToText } = require('../controllers/toolController');

// Configure Multer to store file in memory (RAM)
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Define the route: User sends POST request with a file named 'image'
router.post('/convert-image', upload.single('image'), convertImage);

// NEW Route for PDF
router.post('/pdf-to-text', upload.single('file'), convertPdfToText);

module.exports = router;