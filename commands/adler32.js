export const description = 'Print the Adler-32 checksum of text';

export function run(args) {
  let [a, b] = [1, 0];
  for (const byte of Buffer.from(args.join(' '))) {
    a = (a + byte) % 65_521;
    b = (b + a) % 65_521;
  }
  return (b * 65_536 + a).toString(16).padStart(8, '0');
}
