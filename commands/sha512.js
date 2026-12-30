import { createHash } from 'node:crypto';

export const description = 'Print the SHA-512 hash of text';

export function run(args) {
  const text = args.join(' ');
  return createHash('sha512').update(text).digest('hex');
}
