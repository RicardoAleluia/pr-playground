export const description = 'Print the Collatz sequence of a number';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const sequence = [parse(input)];
  while (sequence.at(-1) !== 1) {
    const value = sequence.at(-1);
    sequence.push(value % 2 ? value * 3 + 1 : value / 2);
  }
  return sequence.join(' ');
}
