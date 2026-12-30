export const description = 'Last lines of text: tail <count> <text>';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isSafeInteger(value) || value < 0) throw new Error('expected a whole number');
  return value;
};

export function run([count, ...rest]) {
  const lines = rest.join('\n').split('\n');
  return lines.slice(Math.max(0, lines.length - parse(count))).join('\n');
}
