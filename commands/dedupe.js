export const description = 'Remove repeated words, keeping the first';

export function run(args) {
  return [...new Set(args)].join(' ');
}
