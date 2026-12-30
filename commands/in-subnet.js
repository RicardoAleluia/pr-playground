export const description = 'Check whether a network contains an address: in-subnet <cidr> <ip>';

const parse = (input) => {
  const parts = /^\d+\.\d+\.\d+\.\d+$/.test(input ?? '') ? input.split('.').map(Number) : [256];
  if (!parts.every((part) => part <= 255)) throw new Error('expected a network and an address such as 10.0.0.0/8 10.1.2.3');
  return parts.reduce((total, part) => total * 256 + part, 0);
};

export function run([network, address]) {
  const [base, bits] = (network ?? '').split('/');
  if (!/^\d+$/.test(bits ?? '') || Number(bits) > 32) throw new Error('expected a network such as 10.0.0.0/8');
  const size = 2 ** (32 - Number(bits));
  return Math.floor(parse(base) / size) === Math.floor(parse(address) / size) ? 'yes' : 'no';
}
