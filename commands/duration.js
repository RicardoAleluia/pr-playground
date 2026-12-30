export const description = 'Format seconds as hours, minutes and seconds';

export function run([input]) {
  const total = Number(input);
  if (!Number.isInteger(total) || total < 0) throw new Error('expected a whole number of seconds');
  return `${Math.floor(total / 3600)}h ${Math.floor((total % 3600) / 60)}m ${total % 60}s`;
}
