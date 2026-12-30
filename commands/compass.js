export const description = 'Compass direction of an angle in degrees';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return value;
};

const points = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];

export function run([input]) {
  const degrees = ((parse(input) % 360) + 360) % 360;
  return points[Math.round(degrees / 22.5) % 16];
}
