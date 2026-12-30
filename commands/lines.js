export const description = 'Count lines';

export function run(args) {
  const text = args.join(' ');
  return String(text ? text.split('\n').length : 0);
}
