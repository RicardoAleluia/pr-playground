export const description = 'First n terms of the Recamán sequence';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const count = parse(input);
  const series = [0];
  const seen = new Set(series);
  while (series.length < count) {
    const back = series.at(-1) - series.length;
    const next = back > 0 && !seen.has(back) ? back : series.at(-1) + series.length;
    series.push(next);
    seen.add(next);
  }
  return series.join(' ');
}
