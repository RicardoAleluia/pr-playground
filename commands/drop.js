export const description = 'Remove the first words: drop <count> <text>';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isSafeInteger(value) || value < 0) throw new Error('expected a whole number');
  return value;
};

export function run([count, ...rest]) {
  return rest.join(' ').trim().split(/\s+/).slice(parse(count)).join(' ');
}
