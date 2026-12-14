const express = require('express');
const fs = require('fs');

const database = process.argv[2];

async function countStudents(path) {
  let content;

  try {
    content = await fs.promises.readFile(path, 'utf-8');
  } catch (error) {
    throw new Error('Cannot load the database');
  }

  const lines = content.split('\n');
  const withoutHeader = lines.slice(1);
  const students = withoutHeader.filter((line) => line.trim() !== '');

  const byField = {};
  for (const line of students) {
    const columns = line.split(',');
    const firstname = columns[0];
    const field = columns[3];

    if (!byField[field]) {
      byField[field] = [];
    }
    byField[field].push(firstname);
  }

  const output = [];
  output.push(`Number of students: ${students.length}`);
  for (const [field, firstnames] of Object.entries(byField)) {
    output.push(`Number of students in ${field}: ${firstnames.length}. List: ${firstnames.join(', ')}`);
  }

  return output.join('\n');
}

const app = express();

app.get('/', (req, res) => {
  res.type('text/plain');
  res.send('Hello Holberton School!');
});

app.get('/students', (req, res) => {
  res.type('text/plain');
  countStudents(database)
    .then((report) => {
      res.send(`This is the list of our students\n${report}`);
    })
    .catch((error) => {
      res.send(`This is the list of our students\n${error.message}`);
    });
});

app.listen(1245);

module.exports = app;
