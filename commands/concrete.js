export const description = 'Bags of concrete: concrete <length m> <width m> <depth cm> <kg per bag>';

export function run(args) {
  const values = args.map(Number);
  if (values.length !== 4 || !values.every((value) => value > 0)) throw new Error('expected <length m> <width m> <depth cm> <kg per bag>');
  const [length, width, depth, bag] = values;
  return String(Math.ceil(Number(((length * width * (depth / 100) * 2400) / bag).toFixed(6))));
}
