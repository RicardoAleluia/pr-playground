export const description = 'Encode or decode text with ROT13';

export function run(args) {
  const text = args.join(' ');
  return text.replace(/[a-z]/gi, (char) => {
    const base = char <= 'Z' ? 65 : 97;
    return String.fromCharCode(((char.charCodeAt(0) - base + 13) % 26) + base);
  });
}
