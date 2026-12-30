export const description = 'Show the contents of a JWT, without checking the signature';

export function run([input]) {
  const parts = (input ?? '').split('.');
  try {
    if (parts.length !== 3) throw new Error();
    return parts.slice(0, 2).map((part) => JSON.stringify(JSON.parse(Buffer.from(part, 'base64url').toString()))).join('\n');
  } catch {
    throw new Error('expected a JWT');
  }
}
