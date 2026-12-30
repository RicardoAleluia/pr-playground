export const description = 'Raise e to a power';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return value;
};

export function run([input]) {
  return String(Number(Math.exp(parse(input)).toPrecision(10)));
}
