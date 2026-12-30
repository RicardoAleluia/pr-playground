export const description = 'Convert km/h to a pace per km';

export function run([input]) {
  const speed = Number(input);
  if (!(speed > 0)) throw new Error('expected a positive speed');
  const seconds = Math.round(3600 / speed);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')} /km`;
}
