export const description = 'Time constant in seconds: rc-time <ohms> <microfarads>';

export function run(args) {
  const [ohms, farads] = args.map(Number);
  if (args.length !== 2 || !(ohms > 0) || !(farads > 0)) throw new Error('expected <ohms> <microfarads>');
  return String(Number((ohms * farads * 1e-6).toPrecision(6)));
}
