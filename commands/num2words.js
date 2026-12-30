export const description = 'Write a number up to 999999999 in English words';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isSafeInteger(value) || value < 0) throw new Error('expected a whole number');
  return value;
};

const small = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
  'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

const say = (value) => {
  if (value < 20) return small[value];
  if (value < 100) return tens[Math.floor(value / 10)] + (value % 10 ? `-${small[value % 10]}` : '');
  const [size, name] = [[1e6, 'million'], [1e3, 'thousand'], [100, 'hundred']].find(([least]) => value >= least);
  return `${say(Math.floor(value / size))} ${name}${value % size ? ` ${say(value % size)}` : ''}`;
};

export function run([input]) {
  const value = parse(input);
  if (value > 999_999_999) throw new Error('expected a number up to 999999999');
  return say(value);
}
