export const description = 'Write non-ASCII characters as numeric HTML entities';

export function run(args) {
  return args.join(' ').replace(/[^\0-\u007f]/gu, (char) => `&#${char.codePointAt(0)};`);
}
