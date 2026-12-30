export const description = 'Sort the characters of text';

export function run(args) {
  return [...args.join('')].sort().join('');
}
