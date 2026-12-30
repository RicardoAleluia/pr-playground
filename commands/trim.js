export const description = 'Remove spaces from both ends of text';

export function run(args) {
  return args.join(' ').trim();
}
