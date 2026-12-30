export const description = 'Decode Base64 text';

export function run(args) {
  const text = args.join(' ');
  return Buffer.from(text, 'base64').toString('utf8');
}
