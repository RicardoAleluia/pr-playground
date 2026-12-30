export const description = 'Round a number up';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return value;
};

export function run([input]) {
  return String(Math.ceil(parse(input)) + 0);
}
