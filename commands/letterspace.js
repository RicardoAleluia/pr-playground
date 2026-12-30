export const description = 'Put a space between characters';

export function run(args) {
  return [...args.join(' ')].join(' ');
}
