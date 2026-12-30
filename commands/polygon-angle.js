export const description = 'Interior angle of a regular polygon with n sides';

export function run([input]) {
  const sides = Number(input);
  if (!Number.isInteger(sides) || sides < 3) throw new Error('expected at least 3 sides');
  return String(Number((((sides - 2) * 180) / sides).toFixed(4)));
}
