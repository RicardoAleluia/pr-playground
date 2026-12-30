import { posix } from 'node:path';

export const description = 'Join and clean a path';

export function run(args) {
  if (!args.length) throw new Error('expected parts of a path');
  return posix.join(...args);
}
