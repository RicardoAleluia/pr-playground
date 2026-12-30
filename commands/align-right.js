export const description = 'Align lines to the right: align-right <width> <text>';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([width, ...rest]) {
  const size = parse(width);
  return rest.join('\n').split('\n').map((line) => line.padStart(size)).join('\n');
}
