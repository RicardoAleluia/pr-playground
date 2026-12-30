export const description = 'List the lucky numbers up to n';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const limit = parse(input);
  if (limit > 100_000) throw new Error('expected a number up to 100000');
  let values = Array.from({ length: Math.ceil(limit / 2) }, (_, index) => 2 * index + 1);
  for (let index = 1; index < values.length && values[index] <= values.length; index += 1) {
    const step = values[index];
    values = values.filter((_, position) => (position + 1) % step);
  }
  return values.join(' ');
}
