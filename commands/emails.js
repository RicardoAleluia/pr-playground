export const description = 'List the email addresses in text';

export function run(args) {
  return args.join(' ').match(/[\w.%+-]+@[\w-]+(?:\.[\w-]+)+/g)?.join('\n') ?? 'none';
}
