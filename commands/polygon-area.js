export const description = 'Area of a regular polygon: polygon-area <sides> <length>';

export function run(args) {
  const [sides, length] = args.map(Number);
  if (args.length !== 2 || !Number.isInteger(sides) || sides < 3 || !(length > 0)) throw new Error('expected <sides> <length>');
  return String(Number(((sides * length ** 2) / (4 * Math.tan(Math.PI / sides))).toFixed(4)));
}
