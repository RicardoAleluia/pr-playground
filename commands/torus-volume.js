export const description = 'Volume of a torus: torus-volume <ring radius> <tube radius>';

export function run(args) {
  const [ring, tube] = args.map(Number);
  if (args.length !== 2 || !(tube > 0) || !(ring >= tube)) throw new Error('expected <ring radius> <tube radius>');
  return String(Number((2 * Math.PI ** 2 * ring * tube ** 2).toFixed(4)));
}
