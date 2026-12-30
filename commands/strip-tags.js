export const description = 'Remove HTML tags from text';

export function run(args) {
  return args.join(' ').replace(/<\/?[a-z!][^>]*>/gi, '');
}
