export const description = 'Convert a Unix timestamp to an ISO date';

export function run([input]) {
  if (!/^-?\d+$/.test(input ?? '')) throw new Error('expected a Unix timestamp in seconds');
  return new Date(Number(input) * 1000).toISOString();
}
