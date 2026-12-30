export const description = 'Rank numbers from largest to smallest, ties share a rank';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  const values = parse(args);
  return values.map((value) => values.filter((other) => other > value).length + 1).join(' ');
}
