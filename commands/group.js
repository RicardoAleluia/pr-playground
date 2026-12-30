export const description = 'Split items into lines of n: group <n> <items>';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([size, ...items]) {
  const length = parse(size);
  const lines = [];
  for (let start = 0; start < items.length; start += length) lines.push(items.slice(start, start + length).join(' '));
  return lines.join('\n');
}
