export const description = 'List the divisors of a number';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const value = parse(input);
  const low = [];
  const high = [];
  for (let divisor = 1; divisor * divisor <= value; divisor += 1) {
    if (value % divisor) continue;
    low.push(divisor);
    if (divisor * divisor !== value) high.unshift(value / divisor);
  }
  return [...low, ...high].join(' ');
}
