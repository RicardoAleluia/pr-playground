export const description = 'Capitalise the first letter of each word';

export function run(args) {
  const text = args.join(' ');
  return text.toLowerCase().replace(/(^|\s)\S/g, (match) => match.toUpperCase());
}
