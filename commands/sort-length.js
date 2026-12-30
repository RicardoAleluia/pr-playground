export const description = 'Sort words by length';

export function run(args) {
  return [...args].sort((a, b) => a.length - b.length).join(' ');
}
