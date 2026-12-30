export const description = 'List the UTF-8 bytes of each character';

export function run(args) {
  return [...args.join(' ')].map((char) => `${char}: ${[...Buffer.from(char)].map((byte) => byte.toString(16).padStart(2, '0')).join(' ')}`).join('\n');
}
