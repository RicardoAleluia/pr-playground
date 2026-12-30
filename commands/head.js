export const description = 'First lines of text: head <count> <text>';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isSafeInteger(value) || value < 0) throw new Error('expected a whole number');
  return value;
};

export function run([count, ...rest]) {
  return rest.join('\n').split('\n').slice(0, parse(count)).join('\n');
}
