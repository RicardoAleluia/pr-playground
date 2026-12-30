export const description = 'Remove all whitespace';

export function run(args) {
  return args.join('').replace(/\s+/g, '');
}
