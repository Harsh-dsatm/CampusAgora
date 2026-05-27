const FormData = require('form-data');
const fs = require('fs');
const path = require('path');

async function test() {
  const { default: fetch } = await import('node-fetch');
  
  const form = new FormData();
  form.append('resume', fs.createReadStream('test.pdf'));

  const res = await fetch('http://localhost:5000/api/resume/upload', {
    method: 'POST',
    body: form,
    headers: form.getHeaders()
  });

  const data = await res.json();
  console.log(JSON.stringify(data, null, 2));
}

test().catch(console.error);