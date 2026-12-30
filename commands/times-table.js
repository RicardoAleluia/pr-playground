export const description = 'Multiplication table of a number, from 1 to 10';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return value;
};

export function run([input]) {
  const value = parse(input);
  return Array.from({ length: 10 }, (_, index) => `${value} x ${index + 1} = ${Number((value * (index + 1)).toFixed(10))}`).join('\n');
}
