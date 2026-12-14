const fs = require('fs');

function countStudent(path) {
  let content;

  try {
    content = fs.readFileSync(path, 'utf8');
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

  console.log(`Number of students: ${students.length}`);
  for (const [field, firstname] of Object.entries(byField)) {
    console.log(`Number of students in ${field}: ${firstname.length}. List: ${firstname.join(', ')}`);
  }
}

module.exports = countStudent;
