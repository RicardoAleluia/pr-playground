export const description = 'Show the flag emoji of a two-letter country code';

export function run([code]) {
  if (!/^[a-z]{2}$/i.test(code ?? '')) throw new Error('expected a two-letter country code');
  return String.fromCodePoint(...[...code.toUpperCase()].map((char) => char.charCodeAt(0) + 0x1f1a5));
}
