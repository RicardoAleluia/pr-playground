export const description = 'Round a number: round <number> [decimals]';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return value;
};

export function run([input, decimals = '0']) {
  const places = Number(decimals);
  if (!Number.isInteger(places) || places < 0 || places > 15) throw new Error('expected 0 to 15 decimals');
  const value = parse(input);
  const rounded = Number(`${Math.round(Number(`${Math.abs(value)}e${places}`))}e-${places}`);
  return String(value < 0 ? 0 - rounded : rounded);
}
