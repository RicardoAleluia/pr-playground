import { createHash } from 'node:crypto';

export const description = 'Print the SHA3-256 hash of text';

export function run(args) {
  return createHash('sha3-256').update(args.join(' ')).digest('hex');
}
