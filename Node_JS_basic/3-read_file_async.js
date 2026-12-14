// On récupère le module intégré qui gère les fichiers
const fs = require('fs');

// async : la fonction renvoie automatiquement une Promise
async function countStudents(path) {
  let content;

  // Étape 1 : on lit le fichier SANS bloquer Node (asynchrone)
  try {
    content = await fs.promises.readFile(path, 'utf8');
  } catch (error) {
    // L'erreur fait échouer la Promise → le .catch() du test la reçoit
    throw new Error('Cannot load the database');
  }

  // Étape 2 : on découpe le texte en lignes
  const lines = content.split('\n');

  // Étape 3 : on enlève la ligne des titres et les lignes vides
  const withoutHeader = lines.slice(1);
  const students = withoutHeader.filter((line) => line.trim() !== '');

  // Étapes 4 et 5 : on découpe chaque ligne et on range les prénoms par filière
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

  // Étape 6 : affichage
  console.log(`Number of students: ${students.length}`);
  for (const [field, firstnames] of Object.entries(byField)) {
    console.log(`Number of students in ${field}: ${firstnames.length}. List: ${firstnames.join(', ')}`);
  }
}

module.exports = countStudents;
