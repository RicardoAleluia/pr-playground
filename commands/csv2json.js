export const description = 'Convert CSV with a header row to JSON';

const parse = (text) => {
  const rows = [[]];
  for (const [, quoted, plain, end] of text.matchAll(/(?:"((?:[^"]|"")*)"|([^",\r\n]*))(,|\r?\n|$)/g)) {
    rows.at(-1).push(quoted?.replaceAll('""', '"') ?? plain);
    if (!end) break;
    if (end !== ',') rows.push([]);
  }
  return rows;
};

export function run(args) {
  const [header, ...rows] = parse(args.join(' ').trim());
  if (!rows.length) throw new Error('expected a header row and at least one more row');
  return JSON.stringify(rows.map((row) => Object.fromEntries(header.map((name, index) => [name, row[index] ?? '']))));
}
