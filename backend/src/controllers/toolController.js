const sharp = require('sharp');

// @desc    Convert JPG to PNG
// @route   POST /api/tools/convert-image
exports.convertImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    // 1. Get the file buffer from memory
    const inputBuffer = req.file.buffer;

    // 2. Use Sharp to convert (JPG -> PNG)
    const outputBuffer = await sharp(inputBuffer)
      .toFormat('png')
      .toBuffer();

    // 3. Set headers so the browser treats this as a file download
    res.set('Content-Type', 'image/png');
    res.set('Content-Disposition', `attachment; filename="converted-image.png"`);
    
    // 4. Send the file back
    res.send(outputBuffer);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Conversion failed' });
  }
};