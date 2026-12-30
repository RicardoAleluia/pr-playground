export const description = 'Convert an Excel serial number to a date';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const serial = parse(input);
  if (serial < 61 || serial > 2_958_465) throw new Error('expected a number from 61 to 2958465');
  return new Date(Date.UTC(1899, 11, 30) + serial * 86_400_000).toISOString().slice(0, 10);
}
