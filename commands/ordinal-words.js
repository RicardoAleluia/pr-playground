export const description = 'Write an ordinal up to 99 in words';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

const ones = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh',
  'twelfth', 'thirteenth', 'fourteenth', 'fifteenth', 'sixteenth', 'seventeenth', 'eighteenth', 'nineteenth'];
const tens = ['', '', 'twent', 'thirt', 'fort', 'fift', 'sixt', 'sevent', 'eight', 'ninet'];

export function run([input]) {
  const value = parse(input);
  if (value > 99) throw new Error('expected a number up to 99');
  if (value < 20) return ones[value];
  return value % 10 ? `${tens[Math.floor(value / 10)]}y-${ones[value % 10]}` : `${tens[value / 10]}ieth`;
}
