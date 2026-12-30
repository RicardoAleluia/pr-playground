export const description = 'Möbius function of a number';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  let rest = parse(input);
  let sign = 1;
  for (let divisor = 2; divisor * divisor <= rest; divisor += 1) {
    if (rest % divisor) continue;
    rest /= divisor;
    if (rest % divisor === 0) return '0';
    sign = -sign;
  }
  return String(rest > 1 ? -sign : sign);
}
