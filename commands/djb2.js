export const description = 'Print the 32-bit djb2 hash of text';

export function run(args) {
  let hash = 5381;
  for (const byte of Buffer.from(args.join(' '))) hash = (Math.imul(hash, 33) + byte) >>> 0;
  return String(hash);
}
