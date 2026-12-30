export const description = 'Remove emoji from text';

export function run(args) {
  return args
    .join(' ')
    .replace(/[\p{Extended_Pictographic}\u{1f1e6}-\u{1f1ff}\u{1f3fb}-\u{1f3ff}\u200d\ufe0f]/gu, '')
    .replace(/ {2,}/g, ' ')
    .trim();
}
