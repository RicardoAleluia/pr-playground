export const description = 'Keep every nth item: every-nth <n> <items>';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([step, ...items]) {
  const size = parse(step);
  return items.filter((_, index) => (index + 1) % size === 0).join(' ');
}
