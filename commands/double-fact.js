export const description = 'Double factorial: 7!! = 7 x 5 x 3 x 1';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isSafeInteger(value) || value < 0) throw new Error('expected a whole number');
  return value;
};

export function run([input]) {
  const value = parse(input);
  if (value > 5000) throw new Error('expected a number up to 5000');
  let result = 1n;
  for (let factor = value; factor > 1; factor -= 2) result *= BigInt(factor);
  return String(result);
}
