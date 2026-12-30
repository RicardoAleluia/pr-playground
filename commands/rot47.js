export const description = 'Encode or decode text with ROT47';

export function run(args) {
  return args.join(' ').replace(/[!-~]/g, (char) => String.fromCharCode(((char.charCodeAt(0) - 33 + 47) % 94) + 33));
}
