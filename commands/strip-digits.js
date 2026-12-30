export const description = 'Remove digits from text';

export function run(args) {
  return args.join(' ').replace(/\d/g, '');
}
