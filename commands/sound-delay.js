export const description = 'Distance in km to lightning, from seconds until thunder: sound-delay <seconds>';

export function run([input]) {
  const seconds = Number(input);
  if (!(seconds > 0)) throw new Error('expected a positive <seconds>');
  return String(Number((seconds * 0.343).toPrecision(6)));
}
