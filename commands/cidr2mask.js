export const description = 'Convert a prefix length such as /24 to a subnet mask';

export function run([input]) {
  const match = /^\/?(\d{1,2})$/.exec(input ?? '');
  if (!match || Number(match[1]) > 32) throw new Error('expected a prefix from /0 to /32');
  const mask = 2 ** 32 - 2 ** (32 - Number(match[1]));
  return [24, 16, 8, 0].map((shift) => (mask >>> shift) & 255).join('.');
}
