const fetch = require('node-fetch');

async function test() {
  const res = await fetch('http://localhost:5000/api/evaluation/evaluate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      question: "How do you handle state management in a React application?",
      topic: "React",
      difficulty: "medium",
      answer: "I use useState for local state and Redux for global state management. useState is a hook that lets you add state to functional components. Redux helps manage state across the entire application using actions and reducers."
    })
  });

  const data = await res.json();
  console.log(JSON.stringify(data, null, 2));
}

test().catch(console.error);