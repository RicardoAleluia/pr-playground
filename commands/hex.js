export const description = 'Encode text as hexadecimal';

export function run(args) {
  const text = args.join(' ');
  return Buffer.from(text, 'utf8').toString('hex');
}
