export const description = 'Trim text and collapse repeated spaces';

export function run(args) {
  const text = args.join(' ');
  return text.trim().replace(/\s+/g, ' ');
}
