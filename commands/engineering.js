export const description = 'Write a number with an exponent that is a multiple of 3';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return value;
};

export function run([input]) {
  const value = parse(input);
  if (value === 0) return '0';
  const exponent = Math.floor(Number(value.toExponential().split('e')[1]) / 3) * 3;
  return `${Number((value / 10 ** exponent).toPrecision(12))}e${exponent}`;
}
