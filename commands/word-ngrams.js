export const description = 'List groups of n words: word-ngrams <n> <text>';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([size, ...rest]) {
  const words = rest.join(' ').match(/\S+/g) ?? [];
  const length = parse(size);
  if (length > words.length) throw new Error('text has fewer than n words');
  return Array.from({ length: words.length - length + 1 }, (_, start) => words.slice(start, start + length).join(' ')).join('\n');
}
