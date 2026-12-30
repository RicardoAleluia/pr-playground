export const description = 'Print -1, 0 or 1 for the sign of a number';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return value;
};

export function run([input]) {
  const value = parse(input);
  if (value === 0) return '0';
  return value > 0 ? '1' : '-1';
}
