export const description = 'Split text into groups: chunk <size> <text>';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([size, ...rest]) {
  const chars = [...rest.join(' ')];
  const length = parse(size);
  const groups = [];
  for (let start = 0; start < chars.length; start += length) groups.push(chars.slice(start, start + length).join(''));
  return groups.join(' ');
}
