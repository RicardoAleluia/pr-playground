export const description = 'Repeat text: repeat <times> <text>';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([times, ...rest]) {
  return rest.join(' ').repeat(parse(times));
}
