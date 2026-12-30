export const description = 'Write a number in scientific notation';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return value;
};

export function run([input]) {
  return parse(input).toExponential();
}
