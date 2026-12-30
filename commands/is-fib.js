export const description = 'Check whether a number is in the Fibonacci sequence';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isSafeInteger(value) || value < 0) throw new Error('expected a whole number');
  return value;
};

export function run([input]) {
  const value = parse(input);
  let [current, next] = [0, 1];
  while (current < value) [current, next] = [next, current + next];
  return current === value ? 'yes' : 'no';
}
