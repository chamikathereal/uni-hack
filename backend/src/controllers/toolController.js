const sharp = require('sharp');
const pdf = require('pdf-extraction'); // Switched to pdf-extraction

// @desc    Convert JPG to PNG
// @route   POST /api/tools/convert-image
exports.convertImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const inputBuffer = req.file.buffer;
    const outputBuffer = await sharp(inputBuffer)
      .toFormat('png')
      .toBuffer();

    res.set('Content-Type', 'image/png');
    res.set('Content-Disposition', `attachment; filename="converted-image.png"`);
    res.send(outputBuffer);

  } catch (error) {
    console.error("Image Error:", error);
    res.status(500).json({ message: 'Conversion failed' });
  }
};

// @desc    Extract Text from PDF
// @route   POST /api/tools/pdf-to-text
exports.convertPdfToText = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    console.log("Processing PDF..."); // Debug log

    // pdf-extraction works exactly like pdf-parse
    const data = await pdf(req.file.buffer);
    const extractedText = data.text;

    if (!extractedText || extractedText.trim().length === 0) {
        return res.status(400).json({ message: 'Could not extract text. Is the PDF a scanned image?' });
    }

    res.set('Content-Type', 'text/plain');
    res.set('Content-Disposition', `attachment; filename="lecture-notes.txt"`);
    res.send(extractedText);

  } catch (error) {
    console.error("PDF Processing Error Full Details:", error);
    res.status(500).json({ message: 'PDF parsing failed. See server logs.' });
  }
};