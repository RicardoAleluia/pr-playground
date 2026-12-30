export const description = 'Century of a year';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  return String(Math.ceil(parse(input) / 100));
}
