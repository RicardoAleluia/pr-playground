export const description = 'Logarithm: log <number> [base], natural by default';

export function run([input, base]) {
  const [value, radix] = [Number(input), base === undefined ? Math.E : Number(base)];
  if (!(value > 0) || !(radix > 0) || radix === 1) throw new Error('expected a positive number and base');
  return String(Number((Math.log(value) / Math.log(radix)).toFixed(10)));
}
