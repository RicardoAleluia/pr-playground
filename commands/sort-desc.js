export const description = 'Sort words in reverse alphabetical order';

export function run(args) {
  return [...args].sort((a, b) => b.localeCompare(a)).join(' ');
}
