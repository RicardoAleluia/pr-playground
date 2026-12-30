export const description = "Print n rows of Pascal's triangle";

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const count = parse(input);
  const rows = [[1n]];
  while (rows.length < count) {
    const last = rows.at(-1);
    rows.push([1n, ...last.slice(1).map((value, index) => value + last[index]), 1n]);
  }
  return rows.map((row) => row.join(' ')).join('\n');
}
