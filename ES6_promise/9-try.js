export default function guardrail(mathFunction) {
  const queue = [];

  try {
    const valeur = mathFunction();
    queue.push(valeur);
  } catch (error) {
    queue.push(String(error));
  } finally {
    console.log('Guadrail was processed');
  }
  return queue;
}
