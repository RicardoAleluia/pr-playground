export const description = 'Draw a progress bar for a percentage';

export function run([input]) {
  const percent = Number(input);
  if (!input?.trim() || !(percent >= 0 && percent <= 100)) throw new Error('expected a percentage from 0 to 100');
  const filled = Math.round(percent / 5);
  return `[${'#'.repeat(filled)}${'.'.repeat(20 - filled)}] ${percent}%`;
}
