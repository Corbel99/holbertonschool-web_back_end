import signUpUser from './4-user-promise';
import uploadPhoto from './5-photo-reject';

export default function handleProfileSignup(firstName, lastName, fileName) {
  // 1. on lance les deux promesses et on attend qu'elles soient TOUTES terminées
  return Promise.allSettled([
    signUpUser(firstName, lastName),
    uploadPhoto(fileName),
  ]).then((bilans) => {
    const resultat = [];

    for (const bilan of bilans) {
      if (bilan.status === 'fulfilled') {
        resultat.push({ status: bilan.status, value: bilan.value });
      } else {
        resultat.push({ status: bilan.status, value: String(bilan.reason) });
      }
    }

    return resultat;
  });
}
