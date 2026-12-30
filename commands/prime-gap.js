export const description = "Distance from a number's previous prime to its next prime";

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

const isPrime = (value) => {
  for (let divisor = 2; divisor * divisor <= value; divisor += 1) if (value % divisor === 0) return false;
  return value > 1;
};

export function run([input]) {
  const value = parse(input);
  if (value < 3) throw new Error('expected a number from 3');
  let [low, high] = [value - 1, value + 1];
  while (!isPrime(low)) low -= 1;
  while (!isPrime(high)) high += 1;
  return `${high - low} (${low} to ${high})`;
}
