export const description = 'Folder part of a path';

export function run(args) {
  const path = args.join(' ');
  if (!path) throw new Error('expected a path');
  const match = /^(.*?)[\\/]+[^\\/]*[\\/]*$/.exec(path);
  if (!match) return '.';
  return match[1] || path[0];
}
