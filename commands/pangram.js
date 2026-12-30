export const description = 'Check whether text uses every letter A-Z';

export function run(args) {
  const text = args.join(' ');
  return new Set(text.toLowerCase().match(/[a-z]/g)).size === 26 ? 'yes' : 'no';
}
