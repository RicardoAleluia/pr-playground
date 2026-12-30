export const description = 'File name at the end of a path';

export function run(args) {
  const name = args.join(' ').replace(/[\\/]+$/, '').split(/[\\/]/).at(-1);
  if (!name) throw new Error('expected a path');
  return name;
}
