export const description = "First n terms of Stern's diatomic sequence";

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const count = parse(input);
  const series = [0, 1];
  for (let n = 2; n < count; n += 1) series.push(n % 2 ? series[(n - 1) / 2] + series[(n + 1) / 2] : series[n / 2]);
  return series.slice(0, count).join(' ');
}
