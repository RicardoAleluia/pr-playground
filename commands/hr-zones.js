export const description = 'Training heart-rate zones for an age';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const age = parse(input);
  if (age > 120) throw new Error('expected an age up to 120');
  const beats = (percent) => Math.round(((220 - age) * percent) / 100);
  return [50, 60, 70, 80, 90].map((low, index) => `zone ${index + 1}: ${beats(low)}-${beats(low + 10)}`).join('\n');
}
