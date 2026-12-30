export const description = 'Rotate a point around 0,0: rotate-point <x,y> <degrees>';

export function run([point, degrees]) {
  const [x, y, ...rest] = (point ?? '').split(',').map(Number);
  const angle = (Number(degrees) * Math.PI) / 180;
  if (rest.length || ![x, y, angle].every(Number.isFinite)) throw new Error('expected <x,y> <degrees>');
  return [x * Math.cos(angle) - y * Math.sin(angle), x * Math.sin(angle) + y * Math.cos(angle)].map((value) => Number(value.toFixed(4)) + 0).join(',');
}
