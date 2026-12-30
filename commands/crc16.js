export const description = 'Print the CRC-16/CCITT-FALSE checksum of text';

export function run(args) {
  let crc = 0xffff;
  for (const byte of Buffer.from(args.join(' '))) {
    crc ^= byte << 8;
    for (let bit = 0; bit < 8; bit += 1) crc = (crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1) & 0xffff;
  }
  return crc.toString(16).padStart(4, '0');
}
