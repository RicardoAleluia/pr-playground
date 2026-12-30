export const description = 'Remove repeated lines, keeping the first';

export function run(args) {
  return [...new Set(args.join('\n').split('\n'))].join('\n');
}
