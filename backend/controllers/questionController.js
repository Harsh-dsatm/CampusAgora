const Groq = require('groq-sdk');
require('dotenv').config();

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const generateQuestions = async (req, res) => {
  try {
    const { profile, difficulty, questionTypes, numQuestions = 10 } = req.body;

    if (!profile) {
      return res.status(400).json({ error: 'No profile provided' });
    }

    const types = questionTypes || ['technical', 'hr', 'scenario'];
    const perType = Math.ceil(numQuestions / types.length);

    const response = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'user',
          content: `You are an expert interviewer. Generate interview questions and return ONLY a JSON object with no extra text.

Profile:
- Name: ${profile.name}
- Skills: ${profile.skills?.join(', ')}
- Projects: ${profile.projects?.join(', ')}
- Experience: ${profile.experience?.join(', ')}
- Domain: ${profile.domain}
- Difficulty: ${difficulty || 'medium'}
- Types needed: ${types.join(', ')}

Generate exactly ${perType} questions per type selected, for a total of approximately ${numQuestions} questions. Return this JSON:
{
  "technical": [],
  "hr": [],
  "scenario": [],
  "project": []
}

Each question object: { "id": 1, "question": "", "topic": "", "difficulty": "${difficulty || 'medium'}" }
Only populate arrays for the types requested. Leave others as empty arrays.`
        }
      ]
    });

    const raw = response.choices[0].message.content;
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return res.status(500).json({ error: 'AI did not return valid JSON' });
    }

    const questions = JSON.parse(jsonMatch[0]);
    res.json({ success: true, questions });

  } catch (error) {
    console.error('Error generating questions:', error.message);
    res.status(500).json({ error: 'Failed to generate questions', details: error.message });
  }
};

module.exports = { generateQuestions };