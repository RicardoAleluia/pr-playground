export const description = 'Remove vowels from text';

export function run(args) {
  return args.join(' ').replace(/[aeiou]/gi, '');
}
