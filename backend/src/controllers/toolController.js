const sharp = require('sharp');
const pdf = require('pdf-extraction'); // Switched to pdf-extraction
const ytdl = require('@distube/ytdl-core');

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

// @desc    Download YouTube Video
// @route   POST /api/tools/download-video
exports.downloadVideo = async (req, res) => {
  try {
    const { url } = req.body;

    if (!url || !ytdl.validateURL(url)) {
      return res.status(400).json({ message: 'Invalid YouTube URL' });
    }

    // Get Video Info (Title, etc.)
    const info = await ytdl.getInfo(url);
    const title = info.videoDetails.title.replace(/[^\w\s]/gi, ''); // Clean title

    // Set Headers for Download
    res.header('Content-Disposition', `attachment; filename="${title}.mp4"`);
    res.header('Content-Type', 'video/mp4');

    // Pipe the video stream directly to the response
    ytdl(url, { format: 'mp4', quality: 'lowest' }) // 'lowest' is faster for testing, use 'highest' for prod
      .pipe(res);

  } catch (error) {
    console.error("Video Download Error:", error);
    res.status(500).json({ message: 'Failed to download video. YouTube might be blocking the server.' });
  }
};