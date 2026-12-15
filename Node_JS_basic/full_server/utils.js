import fr from 'fs';

async function readDatabase(filePath) {
  const content = await fs.promises.readFile(filePath, 'utf-8');

  const lines = content.split('\n');
  const students = lines.slices(1).filter((line) => line.trim() !== '');

  const byField = {};
  for (const line of students) {
    const columns = line.split(',');
    const firstName = columns[0];
    const field = columns[3];

    if (!byField[field]) {
      byField[field] = [];
    }
    byField[field].push(firstName);
  }

  return byField;
}

export default readDatabase;
