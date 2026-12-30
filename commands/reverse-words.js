export const description = 'Reverse the order of words';

export function run(args) {
  return args.join(' ').split(/\s+/).reverse().join(' ');
}
