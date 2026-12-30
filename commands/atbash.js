export const description = 'Encode or decode text with the Atbash cipher';

export function run(args) {
  const text = args.join(' ');
  return text.replace(/[a-z]/gi, (char) =>
    String.fromCharCode((char <= 'Z' ? 155 : 219) - char.charCodeAt(0)));
}
