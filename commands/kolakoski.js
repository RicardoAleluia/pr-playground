export const description = 'First n terms of the Kolakoski sequence';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const count = parse(input);
  const series = [1, 2, 2];
  for (let index = 2; series.length < count; index += 1) {
    series.push(...Array(series[index]).fill(series.at(-1) === 1 ? 2 : 1));
  }
  return series.slice(0, count).join(' ');
}
