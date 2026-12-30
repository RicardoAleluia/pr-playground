import { createHash } from 'node:crypto';

export const description = 'Print the SHA-256 hash of text';

export function run(args) {
  const text = args.join(' ');
  return createHash('sha256').update(text).digest('hex');
}
