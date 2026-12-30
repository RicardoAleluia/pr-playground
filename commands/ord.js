export const description = 'Print the Unicode code point of each character';

export function run(args) {
  return [...args.join(' ')]
    .map((char) => `U+${char.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}`)
    .join(' ');
}
