const fs = require('fs');

const content = `const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();
const resumeRoutes = require('./routes/resumeRoutes');
const questionRoutes = require('./routes/questionRoutes');
const evaluationRoutes = require('./routes/evaluationRoutes');
const feedbackRoutes = require('./routes/feedbackRoutes');
const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/resume', resumeRoutes);
app.use('/api/questions', questionRoutes);
app.use('/api/evaluation', evaluationRoutes);
app.use('/api/feedback', feedbackRoutes);
app.get('/', (req, res) => {
  res.json({ message: 'Mock Interview API is running' });
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log('Server running on port ' + PORT);
});`;

fs.writeFileSync('server.js', content);
console.log('server.js updated successfully!');
