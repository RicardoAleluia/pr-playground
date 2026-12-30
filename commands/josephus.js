export const description = 'Last person standing: josephus <people> <step>';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([people, step]) {
  const [count, skip] = [parse(people), parse(step)];
  let survivor = 0;
  for (let size = 2; size <= count; size += 1) survivor = (survivor + skip) % size;
  return String(survivor + 1);
}
