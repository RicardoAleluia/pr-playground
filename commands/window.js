export const description = 'Sliding windows of n items: window <n> <items>';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([size, ...items]) {
  const length = parse(size);
  if (length > items.length) throw new Error('n is larger than the number of items');
  return Array.from({ length: items.length - length + 1 }, (_, start) => items.slice(start, start + length).join(' ')).join('\n');
}
