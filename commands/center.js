export const description = 'Centre text: center <width> <text>';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([width, ...rest]) {
  const text = rest.join(' ');
  const left = Math.max(0, Math.floor((parse(width) - text.length) / 2));
  return ' '.repeat(left) + text;
}
