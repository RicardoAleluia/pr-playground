export const description = 'Convert litres to US gallons';

export function run([input]) {
  const value = Number(input);
  if (input === undefined || Number.isNaN(value)) throw new Error('expected a number');
  return String(Number((value / 3.785411784).toFixed(2)));
}
