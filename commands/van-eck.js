export const description = 'First n terms of the Van Eck sequence';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const count = parse(input);
  const series = [0];
  const last = new Map();
  while (series.length < count) {
    const [value, position] = [series.at(-1), series.length - 1];
    series.push(last.has(value) ? position - last.get(value) : 0);
    last.set(value, position);
  }
  return series.join(' ');
}
