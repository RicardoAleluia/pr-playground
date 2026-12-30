export const description = 'Try all 25 shifts of the Caesar cipher';

export function run(args) {
  const text = args.join(' ');
  if (!/[a-z]/i.test(text)) throw new Error('expected some letters');
  return Array.from({ length: 25 }, (_, index) => `${String(index + 1).padStart(2)}: ${text.replace(/[a-z]/gi, (char) => {
    const base = char <= 'Z' ? 65 : 97;
    return String.fromCharCode(((char.charCodeAt(0) - base + 25 - index) % 26) + base);
  })}`).join('\n');
}
