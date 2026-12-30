export const description = 'Stretch a line to a width: justify <width> <text>';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([width, ...rest]) {
  const words = rest.join(' ').match(/\S+/g) ?? [];
  const gaps = words.length - 1;
  const room = parse(width) - words.join('').length;
  if (gaps < 1 || room < gaps) return words.join(' ');
  return words.map((word, index) => (index < gaps ? word + ' '.repeat(Math.floor(room / gaps) + (index < room % gaps ? 1 : 0)) : word)).join('');
}
