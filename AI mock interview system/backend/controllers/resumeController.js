const Groq = require('groq-sdk');
require('dotenv').config();

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const parseResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    let resumeText = '';

    try {
      const pdfParse = require('pdf-parse');
      const pdfData = await pdfParse(req.file.buffer);
      resumeText = pdfData.text;
    } catch (pdfErr) {
      resumeText = req.file.buffer.toString('utf8')
        .replace(/[^\x20-\x7E\n]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    }

    if (!resumeText || resumeText.length < 20) {
      return res.status(400).json({ error: 'Could not extract text from PDF.' });
    }

    const response = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'user',
          content: `Extract details from this resume and return ONLY a JSON object:
          {
            "name": "",
            "skills": [],
            "experience": [],
            "projects": [],
            "education": [],
            "domain": ""
          }
          Resume: ${resumeText.slice(0, 3000)}`
        }
      ]
    });

    const extracted = response.choices[0].message.content;
    const jsonMatch = extracted.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return res.status(500).json({ error: 'AI did not return valid JSON' });
    }
    const profile = JSON.parse(jsonMatch[0]);
    res.json({ success: true, profile });

  } catch (error) {
    console.error('Error:', error.message);
    res.status(500).json({ error: 'Failed to parse resume', details: error.message });
  }
};

module.exports = { parseResume };