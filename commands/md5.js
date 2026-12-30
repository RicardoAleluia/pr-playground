import { createHash } from 'node:crypto';

export const description = 'Print the MD5 hash of text (not for security)';

export function run(args) {
  const text = args.join(' ');
  return createHash('md5').update(text).digest('hex');
}
