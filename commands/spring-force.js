export const description = 'Force in newtons of a spring: spring-force <stiffness> <metres>';

export function run(args) {
  const [stiffness, metres] = args.map(Number);
  if (args.length !== 2 || ![stiffness, metres].every((value) => value > 0)) throw new Error('expected a positive <stiffness> <metres>');
  return String(Number((stiffness * metres).toPrecision(6)));
}
