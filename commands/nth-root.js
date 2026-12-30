export const description = 'Root of a number: nth-root <n> <number>';

export function run(args) {
  const [degree, value] = args.map(Number);
  if (args.length !== 2 || !(degree > 0) || !(value >= 0)) throw new Error('expected <n> <number>, both positive');
  return String(Number((value ** (1 / degree)).toFixed(10)));
}
