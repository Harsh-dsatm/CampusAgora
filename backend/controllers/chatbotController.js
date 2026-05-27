const Groq = require('groq-sdk');
require('dotenv').config();

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const getChatbotResponse = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'No message provided' });
    }

    const response = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'system',
          content: `You are the CampusConnect AI Assistant. You are a professional, friendly, and knowledgeable AI career advisor, coding companion, and software engineering mentor.
Your goal is to help students with:
1. Resume writing and optimization.
2. Technical interview preparation (algorithms, data structures, system design).
3. Soft skills and behavioral questions (HR round prep).
4. Academic and campus projects (suggesting architectures, tech stacks, or debugging code).
5. Career guidance and placement strategies.

Keep your answers structured, encouraging, and clear. Feel free to use markdown format, lists, and code blocks for technical details. Make sure your tone is enthusiastic and highly technical yet accessible.`
        },
        {
          role: 'user',
          content: message
        }
      ]
    });

    const reply = response.choices[0].message.content;
    res.json({ success: true, reply });

  } catch (error) {
    console.error('Error in chatbot controller:', error.message);
    res.status(500).json({ error: 'Failed to fetch response from AI Companion', details: error.message });
  }
};

module.exports = { getChatbotResponse };
