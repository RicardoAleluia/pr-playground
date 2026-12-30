export const description = 'Count distinct words, ignoring case';

export function run(args) {
  const text = args.join(' ');
  return String(new Set(text.toLowerCase().split(/\s+/).filter(Boolean)).size);
}
