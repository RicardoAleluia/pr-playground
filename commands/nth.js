export const description = 'Print an item by position, from 1: nth <position> <items>';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([position, ...items]) {
  const index = parse(position) - 1;
  if (index >= items.length) throw new Error('position out of range');
  return items[index];
}
