const PDFDocument = require('pdfkit');
const fs = require('fs');

const doc = new PDFDocument({ compress: false });
doc.pipe(fs.createWriteStream('test.pdf'));
doc.fontSize(18).text('Kanishka Tamizhmani');
doc.fontSize(12).text('Email: kanishka@email.com | Phone: 9876543210');
doc.moveDown();
doc.fontSize(14).text('SKILLS');
doc.fontSize(12).text('React, Node.js, Python, MongoDB, Express, JavaScript, HTML, CSS');
doc.moveDown();
doc.fontSize(14).text('EDUCATION');
doc.fontSize(12).text('B.Tech Computer Science - Dayanand Sagar University, 2025');
doc.moveDown();
doc.fontSize(14).text('PROJECTS');
doc.fontSize(12).text('1. AI Mock Interview System - Built using React, Node.js, MongoDB');
doc.fontSize(12).text('2. E-Commerce Web App - Full stack project using MERN stack');
doc.moveDown();
doc.fontSize(14).text('EXPERIENCE');
doc.fontSize(12).text('Web Development Intern - XYZ Company, June 2024 - Aug 2024');
doc.end();

doc.on('finish', () => console.log('test.pdf created!'));