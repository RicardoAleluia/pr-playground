export const description = 'Keep only the letters of text';

export function run(args) {
  return args.join('').replace(/\P{L}/gu, '');
}
