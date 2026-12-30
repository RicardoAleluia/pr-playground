export const description = 'List the distinct characters of text';

export function run(args) {
  return [...new Set(args.join(''))].join('');
}
