export const description = 'Insert text at a position: insert <position> <new> <text>';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isSafeInteger(value) || value < 0) throw new Error('expected a whole number');
  return value;
};

export function run([position, added = '', ...rest]) {
  const chars = [...rest.join(' ')];
  chars.splice(parse(position), 0, added);
  return chars.join('');
}
