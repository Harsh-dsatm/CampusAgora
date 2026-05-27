const Groq = require('groq-sdk');
require('dotenv').config();

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const evaluateAnswer = async (req, res) => {
  try {
    const { question, answer, topic, difficulty } = req.body;

    if (!question || !answer) {
      return res.status(400).json({ error: 'Question and answer are required' });
    }

    const response = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'user',
          content: `You are an expert technical interviewer evaluating a candidate's answer.

Question: ${question}
Topic: ${topic}
Difficulty: ${difficulty}
Candidate's Answer: ${answer}

Evaluate the answer and return ONLY a JSON object with no extra text:
{
  "score": <integer between 0 and 10 based on quality>,
  "correctness": "Excellent/Good/Average/Poor",
  "clarity": "Clear/Moderate/Unclear",
  "keywords_found": [],
  "keywords_missing": [],
  "strengths": "",
  "improvements": "",
  "ideal_answer": "Provide a comprehensive, high-quality expected answer that the candidate can learn from."
}`
        }
      ]
    });

    const raw = response.choices[0].message.content;
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return res.status(500).json({ error: 'AI did not return valid JSON' });
    }

    const evaluation = JSON.parse(jsonMatch[0]);
    res.json({ success: true, evaluation });

  } catch (error) {
    console.error('Error evaluating answer:', error.message);
    res.status(500).json({ error: 'Failed to evaluate answer', details: error.message });
  }
};

module.exports = { evaluateAnswer };