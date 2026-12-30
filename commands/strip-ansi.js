export const description = 'Remove ANSI colour codes from text';

export function run(args) {
  return args.join(' ').replace(/\u001b\[[\d;]*[A-Za-z]/g, '');
}
