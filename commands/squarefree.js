export const description = 'List the numbers up to n that no square above 1 divides';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const limit = parse(input);
  if (limit > 100_000) throw new Error('expected a number up to 100000');
  const keep = Array(limit + 1).fill(true);
  for (let root = 2; root * root <= limit; root += 1) {
    for (let value = root * root; value <= limit; value += root * root) keep[value] = false;
  }
  return [...keep.keys()].filter((value) => value && keep[value]).join(' ');
}
