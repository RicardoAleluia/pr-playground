export const description = 'Price after a markup: markup <cost> <percent>';

export function run(args) {
  const [cost, percent] = args.map(Number);
  if (args.length !== 2 || !(cost >= 0) || !(percent >= 0)) throw new Error('expected <cost> <percent>');
  return (cost * (1 + percent / 100)).toFixed(2);
}
