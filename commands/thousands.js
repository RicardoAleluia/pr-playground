export const description = 'Add thousands separators to a number';

export function run([input]) {
  const value = Number(input);
  if (input === undefined || Number.isNaN(value)) throw new Error('expected a number');
  return value.toLocaleString('en-US', { maximumFractionDigits: 20 });
}
