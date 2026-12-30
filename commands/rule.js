export const description = 'Draw a horizontal line: rule <width> [character]';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([width, char = '-']) {
  return char.repeat(parse(width));
}
