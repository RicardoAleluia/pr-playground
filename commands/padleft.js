export const description = 'Pad on the left: padleft <length> <text>';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([length, ...rest]) {
  return rest.join(' ').padStart(parse(length), '.');
}
