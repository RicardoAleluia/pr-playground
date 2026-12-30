export const description = 'Print the 32-bit FNV-1a hash of text';

export function run(args) {
  let hash = 0x811c9dc5;
  for (const byte of Buffer.from(args.join(' '))) hash = Math.imul(hash ^ byte, 0x01000193);
  return (hash >>> 0).toString(16).padStart(8, '0');
}
