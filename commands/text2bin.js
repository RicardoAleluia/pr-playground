export const description = 'Write text as binary bytes';

export function run(args) {
  return [...Buffer.from(args.join(' '))].map((byte) => byte.toString(2).padStart(8, '0')).join(' ');
}
