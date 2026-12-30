export const description = 'Describe an IPv4 network such as 192.168.1.10/24';

export function run([input]) {
  const match = /^(\d+\.\d+\.\d+\.\d+)\/(\d+)$/.exec(input ?? '');
  const parts = match?.[1].split('.').map(Number);
  const bits = Number(match?.[2]);
  if (!match || bits > 32 || !parts.every((part) => part <= 255)) throw new Error('expected a network such as 192.168.1.10/24');
  const size = 2 ** (32 - bits);
  const address = parts.reduce((total, part) => total * 256 + part, 0);
  const network = address - (address % size);
  const format = (value) => [24, 16, 8, 0].map((shift) => (value >>> shift) & 255).join('.');
  return `network: ${format(network)}\nmask: ${format(2 ** 32 - size)}\nlast: ${format(network + size - 1)}\naddresses: ${size}`;
}
