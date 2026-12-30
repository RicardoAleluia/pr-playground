export const description = 'Name the writing systems used in text';

const names = ['Latin', 'Greek', 'Cyrillic', 'Arabic', 'Hebrew', 'Devanagari', 'Thai', 'Hangul', 'Hiragana', 'Katakana', 'Han'];

export function run(args) {
  const text = args.join(' ');
  return names.filter((name) => new RegExp(`\\p{Script=${name}}`, 'u').test(text)).join(' ') || 'none';
}
