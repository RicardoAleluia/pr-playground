export const description = 'Convert a Julian day number to a date';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const date = new Date((parse(input) - 2_440_588) * 86_400_000);
  if (Number.isNaN(date.getTime()) || date.getUTCFullYear() < 1) throw new Error('day number out of range');
  return date.toISOString().slice(0, 10);
}
