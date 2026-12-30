export const description = 'Indent every line: indent <spaces> <text>';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([spaces, ...rest]) {
  return rest.join(' ').replace(/^/gm, ' '.repeat(parse(spaces)));
}
