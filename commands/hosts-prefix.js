export const description = 'Smallest network prefix that fits a number of hosts';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const hosts = parse(input);
  if (hosts > 2 ** 32 - 2) throw new Error('too many hosts');
  let bits = 2;
  while (2 ** bits - 2 < hosts) bits += 1;
  return `/${32 - bits}`;
}
