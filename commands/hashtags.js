export const description = 'List the hashtags in text';

export function run(args) {
  return args.join(' ').match(/#[\p{L}\d_]+/gu)?.join(' ') ?? 'none';
}
