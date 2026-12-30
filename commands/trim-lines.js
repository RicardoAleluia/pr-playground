export const description = 'Remove spaces from both ends of each line';

export function run(args) {
  return args.join('\n').split('\n').map((line) => line.trim()).join('\n');
}
