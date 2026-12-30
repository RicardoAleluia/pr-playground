export const description = 'Most frequent number or numbers';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || values.some(Number.isNaN)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  const counts = new Map();
  for (const value of parse(args)) counts.set(value, (counts.get(value) ?? 0) + 1);
  const top = Math.max(...counts.values());
  return [...counts].filter(([, count]) => count === top).map(([value]) => value).join(' ');
}
