export const description = 'Size of text in UTF-8 bytes';

export function run(args) {
  return String(Buffer.byteLength(args.join(' ')));
}
