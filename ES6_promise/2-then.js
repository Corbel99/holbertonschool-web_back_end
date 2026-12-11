export default function handleResponseFromAPI(promise) {
  return promise
    // si la promesse est tenue → on renvoie l'objet
    .then(() => ({ status: 200, body: 'success' }))
    // si la promesse est rompue → on renvoie une erreur vide
    .catch(() => new Error())
    // dans tous les cas → on affiche le message
    .finally(() => {
      console.log('Got a response from the API');
    });
}
