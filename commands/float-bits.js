export const description = 'Show the sign, exponent and fraction bits of a 32-bit float';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return value;
};

export function run([input]) {
  const buffer = Buffer.alloc(4);
  buffer.writeFloatBE(parse(input));
  const bits = buffer.readUInt32BE().toString(2).padStart(32, '0');
  return `${bits[0]} ${bits.slice(1, 9)} ${bits.slice(9)}`;
}
