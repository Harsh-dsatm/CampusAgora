const Groq = require('groq-sdk');
require('dotenv').config();

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const generateFeedback = async (req, res) => {
  try {
    const { profile, evaluations } = req.body;

    if (!evaluations || evaluations.length === 0) {
      return res.status(400).json({ error: 'No evaluations provided' });
    }

    // Calculate overall score
    const totalScore = evaluations.reduce((sum, e) => sum + Number(e.evaluation.score || 0), 0);
    const averageScore = (totalScore / evaluations.length).toFixed(1);

    // Group scores by topic
    const topicScores = {};
    evaluations.forEach(e => {
      const topic = e.topic || 'General';
      if (!topicScores[topic]) topicScores[topic] = [];
      topicScores[topic].push(Number(e.evaluation.score || 0));
    });

    const topicAverages = {};
    Object.keys(topicScores).forEach(topic => {
      const scores = topicScores[topic];
      topicAverages[topic] = (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1);
    });

    // Collect all missing keywords
    const allMissingKeywords = [];
    evaluations.forEach(e => {
      if (e.evaluation.keywords_missing) {
        allMissingKeywords.push(...e.evaluation.keywords_missing);
      }
    });

    // Ask Groq for final recommendations
    const response = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'user',
          content: `You are an expert career coach. Based on this interview performance, generate a final report and return ONLY a JSON object with no extra text:

Candidate: ${profile?.name || 'Candidate'}
Domain: ${profile?.domain || 'Technology'}
Average Score: ${averageScore}/10
Topic Scores: ${JSON.stringify(topicAverages)}
Missing Keywords: ${allMissingKeywords.join(', ')}
Individual Evaluations: ${evaluations.map(e => `Q: ${e.question} | Score: ${e.evaluation.score} | Correctness: ${e.evaluation.correctness}`).join('\n')}

Return this exact JSON:
{
  "overall_score": ${averageScore},
  "performance_level": "Excellent/Good/Average/Needs Improvement",
  "top_strengths": [],
  "weak_areas": [],
  "topic_performance": ${JSON.stringify(topicAverages)},
  "study_recommendations": [],
  "motivational_message": ""
}`
        }
      ]
    });

    const raw = response.choices[0].message.content;
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return res.status(500).json({ error: 'AI did not return valid JSON' });
    }

    const feedback = JSON.parse(jsonMatch[0]);
    res.json({ success: true, feedback });

  } catch (error) {
    console.error('Error generating feedback:', error.message);
    res.status(500).json({ error: 'Failed to generate feedback', details: error.message });
  }
};

module.exports = { generateFeedback };