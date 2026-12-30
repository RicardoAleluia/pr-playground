export const description = 'Remove the decimal part of a number';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return value;
};

export function run([input]) {
  return String(Math.trunc(parse(input)) + 0);
}
