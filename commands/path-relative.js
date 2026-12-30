import { posix } from 'node:path';

export const description = 'Relative path between two folders: path-relative </from> </to>';

export function run([from, to]) {
  if (!from?.startsWith('/') || !to?.startsWith('/')) throw new Error('expected two absolute paths');
  return posix.relative(from, to) || '.';
}
