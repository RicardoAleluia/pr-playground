export const description = 'Check whether all letters are upper case';

export function run(args) {
  const text = args.join(' ');
  return /\p{L}/u.test(text) && text === text.toUpperCase() ? 'yes' : 'no';
}
