export const description = 'Decode percent-encoded text';

export function run(args) {
  const text = args.join(' ');
  return decodeURIComponent(text);
}
