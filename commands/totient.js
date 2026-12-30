export const description = 'Count the numbers up to n that are coprime to n';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  let rest = parse(input);
  let result = rest;
  for (let divisor = 2; divisor * divisor <= rest; divisor += 1) {
    if (rest % divisor) continue;
    while (rest % divisor === 0) rest /= divisor;
    result -= result / divisor;
  }
  return String(rest > 1 ? result - result / rest : result);
}
