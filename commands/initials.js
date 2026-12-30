export const description = 'Print the initials of a name';

export function run(args) {
  const text = args.join(' ');
  return text
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase())
    .join('');
}
