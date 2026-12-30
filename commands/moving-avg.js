export const description = 'Moving average: moving-avg <window> <numbers>';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run([size, ...args]) {
  const width = Number(size);
  const values = parse(args);
  if (!Number.isInteger(width) || width < 1 || width > values.length) throw new Error('window does not fit the numbers');
  return Array.from({ length: values.length - width + 1 }, (_, start) => (
    Number((values.slice(start, start + width).reduce((total, value) => total + value, 0) / width).toFixed(4))
  )).join(' ');
}
