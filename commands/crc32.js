export const description = 'Print the CRC-32 checksum of text';

export function run(args) {
  let crc = 0xffffffff;
  for (const byte of Buffer.from(args.join(' '), 'utf8')) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
  }
  return ((crc ^ 0xffffffff) >>> 0).toString(16).padStart(8, '0');
}
