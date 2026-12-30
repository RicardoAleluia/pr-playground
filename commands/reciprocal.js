export const description = 'Divide 1 by a number';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return value;
};

export function run([input]) {
  const value = parse(input);
  if (value === 0) throw new Error('zero has no reciprocal');
  return String(1 / value);
}
