export const description = 'Check whether all letters are lower case';

export function run(args) {
  const text = args.join(' ');
  return /\p{L}/u.test(text) && text === text.toLowerCase() ? 'yes' : 'no';
}
