export const description = 'Last prime before a number';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isSafeInteger(value) || value < 0) throw new Error('expected a whole number');
  return value;
};

const isPrime = (value) => {
  for (let divisor = 2; divisor * divisor <= value; divisor += 1) if (value % divisor === 0) return false;
  return value > 1;
};

export function run([input]) {
  let value = parse(input) - 1;
  while (value > 1 && !isPrime(value)) value -= 1;
  if (value < 2) throw new Error('there is no smaller prime');
  return String(value);
}
