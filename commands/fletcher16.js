export const description = 'Print the Fletcher-16 checksum of text';

export function run(args) {
  let [a, b] = [0, 0];
  for (const byte of Buffer.from(args.join(' '))) {
    a = (a + byte) % 255;
    b = (b + a) % 255;
  }
  return ((b << 8) | a).toString(16).padStart(4, '0');
}
