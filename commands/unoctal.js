export const description = 'Convert octal to decimal';

export function run([input]) {
  if (!/^(?:0o)?[0-7]+$/.test(input ?? '')) throw new Error('expected an octal number');
  return String(BigInt(`0o${input.replace('0o', '')}`));
}
