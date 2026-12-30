export const description = 'List the web addresses in text';

export function run(args) {
  return args.join(' ').match(/https?:\/\/[^\s<>"]*[^\s<>".,;:!?)]/g)?.join('\n') ?? 'none';
}
