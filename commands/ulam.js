export const description = 'First n Ulam numbers, up to 500';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const count = parse(input);
  if (count > 500) throw new Error('expected a number up to 500');
  const series = [1, 2];
  while (series.length < count) {
    const known = new Set(series);
    let next = series.at(-1) + 1;
    while (series.filter((value) => 2 * value < next && known.has(next - value)).length !== 1) next += 1;
    series.push(next);
  }
  return series.slice(0, count).join(' ');
}
