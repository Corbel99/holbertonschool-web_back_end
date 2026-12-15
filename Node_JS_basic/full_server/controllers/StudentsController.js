import readDatabase from '../utils';

class StudentsController {
  static getAllStudents(request, response) {
    const arg = process.argv[2];
    const database = arg && arg.endsWith('.csv') ? arg : 'database.csv';

    readDatabase(database)
      .then((byField) => {
        const output = ['This is the list of our students'];

        const fields = Object.keys(byField).sort(
          (a, b) => a.toLowerCase().localeCompare(b.toLowerCase()),
        );

        for (const field of fields) {
          const firstnames = byField[field];
          output.push(`Number of students in ${field}: ${firstnames.length}. List: ${firstnames.join(', ')}`);
        }
        response.status(200).send(output.join('\n'));
      })
      .catch(() => {
        response.status(500).send('Cannot load the database');
      });
  }

  static getAllStudentsByMajor(request, response) {
    const arg = process.argv[2];
    const database = arg && arg.endsWith('.csv') ? arg : 'database.csv';
    const { major } = request.params;

    if (major !== 'CS' && major !== 'SWE') {
      response.status(500).send('Major parameter must be CS or SWE');
      return;
    }

    readDatabase(database)
      .then((byField) => {
        const firstnames = byField[major] || [];
        response.status(200).send(`List: ${firstnames.join(', ')}`);
      })
      .catch(() => {
        response.status(500).send('Cannot load the database');
      });
  }
}

export default StudentsController;
