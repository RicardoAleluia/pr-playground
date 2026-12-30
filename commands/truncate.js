export const description = 'Shorten text: truncate <length> <text>';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([length, ...rest]) {
  const max = parse(length);
  const chars = [...rest.join(' ')];
  return chars.length <= max ? chars.join('') : `${chars.slice(0, max - 1).join('')}…`;
}
