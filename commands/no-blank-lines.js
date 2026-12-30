export const description = 'Remove blank lines';

export function run(args) {
  return args.join('\n').split('\n').filter((line) => line.trim()).join('\n');
}
