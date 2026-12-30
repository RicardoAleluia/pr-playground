export const description = 'Write every character twice';

export function run(args) {
  return args.join(' ').replace(/./gsu, '$&$&');
}
