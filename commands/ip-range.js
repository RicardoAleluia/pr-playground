export const description = 'List the addresses of a small network such as 10.0.0.0/30';

export function run([input]) {
  const match = /^(\d+\.\d+\.\d+\.\d+)\/(\d+)$/.exec(input ?? '');
  const parts = match?.[1].split('.').map(Number);
  const bits = Number(match?.[2]);
  if (!match || bits < 24 || bits > 32 || !parts.every((part) => part <= 255)) throw new Error('expected a network from /24 to /32');
  const size = 2 ** (32 - bits);
  const first = parts[3] - (parts[3] % size);
  return Array.from({ length: size }, (_, index) => [...parts.slice(0, 3), first + index].join('.')).join('\n');
}
