import { domainToASCII } from 'node:url';

export const description = 'Convert an international domain to ASCII';

export function run([input]) {
  const output = domainToASCII(input ?? '');
  if (!output) throw new Error('expected a domain name');
  return output;
}
