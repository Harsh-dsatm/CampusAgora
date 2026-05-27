const fetch = require('node-fetch');

const profile = {
  name: "Kanishka Tamizhmani",
  domain: "Full Stack Development"
};

const evaluations = [
  {
    question: "How do you handle state management in React?",
    topic: "React",
    evaluation: {
      score: 7,
      correctness: "Good",
      keywords_missing: ["Context API", "Redux Toolkit"]
    }
  },
  {
    question: "Explain async programming in Node.js",
    topic: "Node.js",
    evaluation: {
      score: 8,
      correctness: "Excellent",
      keywords_missing: ["event loop", "promises"]
    }
  },
  {
    question: "What is MongoDB aggregation?",
    topic: "MongoDB",
    evaluation: {
      score: 5,
      correctness: "Average",
      keywords_missing: ["pipeline", "group", "match", "project"]
    }
  },
  {
    question: "Tell me about yourself",
    topic: "HR",
    evaluation: {
      score: 8,
      correctness: "Good",
      keywords_missing: []
    }
  },
  {
    question: "Walk me through your AI Mock Interview project",
    topic: "Project",
    evaluation: {
      score: 9,
      correctness: "Excellent",
      keywords_missing: []
    }
  }
];

async function test() {
  const res = await fetch('http://localhost:5000/api/feedback/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ profile, evaluations })
  });

  const data = await res.json();
  console.log(JSON.stringify(data, null, 2));
}

test().catch(console.error);
