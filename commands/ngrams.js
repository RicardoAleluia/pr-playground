export const description = 'List groups of n letters: ngrams <n> <text>';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([size, ...rest]) {
  const chars = [...rest.join(' ')];
  const length = parse(size);
  if (length > chars.length) throw new Error('text is shorter than n');
  return Array.from({ length: chars.length - length + 1 }, (_, start) => chars.slice(start, start + length).join('')).join(' ');
}
