export const description = 'Convert text to upper case';

export function run(args) {
  return args.join(' ').toUpperCase();
}
