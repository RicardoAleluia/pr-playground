export const description = 'Keep only the digits of text';

export function run(args) {
  return args.join('').replace(/\D/g, '');
}
