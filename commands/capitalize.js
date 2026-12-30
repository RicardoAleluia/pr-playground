export const description = 'Capitalise only the first letter';

export function run(args) {
  const text = args.join(' ');
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}
