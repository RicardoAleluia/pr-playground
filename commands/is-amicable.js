export const description = 'Check whether two numbers are amicable';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

const total = (value) => {
  let sum = value > 1 ? 1 : 0;
  for (let divisor = 2; divisor * divisor <= value; divisor += 1) {
    if (value % divisor === 0) sum += divisor * divisor === value ? divisor : divisor + value / divisor;
  }
  return sum;
};

export function run([left, right]) {
  const [a, b] = [parse(left), parse(right)];
  return a !== b && total(a) === b && total(b) === a ? 'yes' : 'no';
}
