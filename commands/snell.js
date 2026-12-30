export const description = 'Refraction angle in degrees: snell <n1> <n2> <angle>';

export function run(args) {
  const [first, second, angle] = args.map(Number);
  if (args.length !== 3 || !(first > 0) || !(second > 0) || !(angle >= 0 && angle < 90)) throw new Error('expected <n1> <n2> <angle>');
  const sine = (first / second) * Math.sin((angle * Math.PI) / 180);
  if (sine > 1) return 'total reflection';
  return String(Number(((Math.asin(sine) * 180) / Math.PI).toFixed(2)));
}
