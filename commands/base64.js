export const description = 'Encode text as Base64';

export function run(args) {
  const text = args.join(' ');
  return Buffer.from(text, 'utf8').toString('base64');
}
