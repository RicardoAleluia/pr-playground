export const description = 'Encode text as URL-safe Base64';

export function run(args) {
  return Buffer.from(args.join(' ')).toString('base64url');
}
