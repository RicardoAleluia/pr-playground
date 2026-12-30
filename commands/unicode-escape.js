export const description = 'Write non-ASCII characters as \\u escapes';

export function run(args) {
  return args.join(' ').replace(/[^\0-\u007f]/g, (char) => `\\u${char.charCodeAt(0).toString(16).padStart(4, '0')}`);
}
