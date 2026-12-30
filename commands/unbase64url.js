export const description = 'Decode URL-safe Base64 text';

export function run([input]) {
  if (!/^[\w-]+=*$/.test(input ?? '')) throw new Error('expected URL-safe Base64 text');
  return Buffer.from(input, 'base64url').toString();
}
