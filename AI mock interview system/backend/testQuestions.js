const fetch = require('node-fetch');

const profile = {
  name: "Kanishka Tamizhmani",
  skills: ["React", "Node.js", "Python", "MongoDB"],
  projects: ["AI Mock Interview System", "E-Commerce Web App"],
  experience: ["Web Development Intern at XYZ Company"],
  domain: "Full Stack Development"
};

async function test() {
  const res = await fetch('http://localhost:5000/api/questions/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ profile })
  });

  const data = await res.json();
  console.log(JSON.stringify(data, null, 2));
}

test().catch(console.error);