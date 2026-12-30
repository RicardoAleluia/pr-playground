export const description = 'Smallest number';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || values.some(Number.isNaN)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  return String(Math.min(...parse(args)));
}
