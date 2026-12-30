export const description = 'First n Bell numbers';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const count = parse(input);
  const series = [];
  let row = [1n];
  while (series.length < count) {
    series.push(row[0]);
    const next = [row.at(-1)];
    for (const value of row) next.push(next.at(-1) + value);
    row = next;
  }
  return series.join(' ');
}
