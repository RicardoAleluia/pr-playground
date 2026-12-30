export const description = 'Percent-encode text for a URL';

export function run(args) {
  const text = args.join(' ');
  return encodeURIComponent(text);
}
