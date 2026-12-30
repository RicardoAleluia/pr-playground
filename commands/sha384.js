import { createHash } from 'node:crypto';

export const description = 'Print the SHA-384 hash of text';

export function run(args) {
  return createHash('sha384').update(args.join(' ')).digest('hex');
}
