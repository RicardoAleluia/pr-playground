export const description = 'Shorten text in the middle: truncate-mid <length> <text>';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([length, ...rest]) {
  const chars = [...rest.join(' ')];
  const max = parse(length);
  if (chars.length <= max) return chars.join('');
  const end = Math.floor((max - 1) / 2);
  return `${chars.slice(0, max - 1 - end).join('')}…${chars.slice(chars.length - end).join('')}`;
}
