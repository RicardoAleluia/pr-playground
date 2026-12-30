export const description = 'Lay items out in columns: columns <count> <items>';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([count, ...items]) {
  const size = parse(count);
  const width = Math.max(0, ...items.map((item) => item.length));
  const rows = [];
  for (let start = 0; start < items.length; start += size) {
    rows.push(items.slice(start, start + size).map((item) => item.padEnd(width)).join('  ').trimEnd());
  }
  return rows.join('\n');
}
