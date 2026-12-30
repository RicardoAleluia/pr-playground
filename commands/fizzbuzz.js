export const description = 'Play FizzBuzz up to n';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  return Array.from({ length: parse(input) }, (_, index) => {
    const value = index + 1;
    return `${value % 3 ? '' : 'Fizz'}${value % 5 ? '' : 'Buzz'}` || value;
  }).join(' ');
}
