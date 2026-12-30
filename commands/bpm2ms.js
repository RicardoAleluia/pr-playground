export const description = 'Milliseconds per beat, half beat and quarter beat';

export function run([input]) {
  const tempo = Number(input);
  if (!(tempo > 0)) throw new Error('expected a positive tempo');
  return [1, 2, 4].map((part) => Number((60_000 / tempo / part).toFixed(2))).join(' ');
}
