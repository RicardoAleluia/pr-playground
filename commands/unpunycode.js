import { domainToUnicode } from 'node:url';

export const description = 'Convert an ASCII domain back to Unicode';

export function run([input]) {
  const output = domainToUnicode(input ?? '');
  if (!output) throw new Error('expected a domain name');
  return output;
}
