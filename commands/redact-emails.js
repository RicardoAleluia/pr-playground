export const description = 'Replace email addresses with [email]';

export function run(args) {
  return args.join(' ').replace(/[\w.%+-]+@[\w-]+(?:\.[\w-]+)+/g, '[email]');
}
