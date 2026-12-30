export const description = 'Shorten repeated characters to one';

export function run(args) {
  return args.join(' ').replace(/(.)\1+/gsu, '$1');
}
