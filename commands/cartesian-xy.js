export const description = 'Convert radius and angle to x,y: cartesian-xy <radius> <degrees>';

export function run(args) {
  const [radius, degrees] = args.map(Number);
  if (args.length !== 2 || !Number.isFinite(radius) || !Number.isFinite(degrees)) throw new Error('expected <radius> <degrees>');
  const angle = (degrees * Math.PI) / 180;
  return [radius * Math.cos(angle), radius * Math.sin(angle)].map((value) => Number(value.toFixed(4)) + 0).join(',');
}
