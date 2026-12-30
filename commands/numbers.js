export const description = 'List the numbers in text';

export function run(args) {
  return args.join(' ').match(/-?\d+(?:\.\d+)?/g)?.join(' ') ?? 'none';
}
