export const description = "Read two's complement bits as a number";

export function run(args) {
  const bits = args.join('').replace(/[\s_]/g, '');
  if (!/^[01]{2,}$/.test(bits)) throw new Error('expected binary digits');
  return String(BigInt.asIntN(bits.length, BigInt(`0b${bits}`)));
}
