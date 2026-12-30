export const description = 'Count lines, words and characters';

export function run(args) {
  const text = args.join(' ');
  return `lines: ${text ? text.split('\n').length : 0}\nwords: ${(text.match(/\S+/g) ?? []).length}\ncharacters: ${[...text].length}`;
}
