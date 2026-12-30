import { createHash } from 'node:crypto';

export const description = 'Print the SHA-1 hash of text (not for security)';

export function run(args) {
  const text = args.join(' ');
  return createHash('sha1').update(text).digest('hex');
}
