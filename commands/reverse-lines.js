export const description = 'Reverse the order of lines';

export function run(args) {
  return args.join('\n').split('\n').reverse().join('\n');
}
