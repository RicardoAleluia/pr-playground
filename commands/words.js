export const description = 'Count words';

export function run(args) {
  const text = args.join(' ');
  return String(text.split(/\s+/).filter(Boolean).length);
}
