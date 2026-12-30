export const description = 'Convert decimal degrees to degrees, minutes and seconds';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return value;
};

export function run([input]) {
  const value = parse(input);
  const total = Math.round(Math.abs(value) * 3600);
  return `${value < 0 ? '-' : ''}${Math.floor(total / 3600)}°${Math.floor((total % 3600) / 60)}'${total % 60}"`;
}
