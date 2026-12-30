export const description = 'Escape the special characters of a regular expression';

export function run(args) {
  return args.join(' ').replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
}
