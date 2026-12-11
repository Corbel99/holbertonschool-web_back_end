export default function guardrail(mathFunction) {
  const queue = [];

  try {
    const valeur = mathFunction();
    queue.push(valeur);
  } catch (error) {
    queue.push(String(error));
  } finally {
    queue.push('Guardrail was processed');
  }
  return queue;
}
