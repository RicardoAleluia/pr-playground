export const description = "Encode text with Bacon's cipher (26 letters)";

export function run(args) {
  const letters = args.join('').toLowerCase().match(/[a-z]/g) ?? [];
  return letters
    .map((letter) => (letter.charCodeAt(0) - 97).toString(2).padStart(5, '0').replaceAll('0', 'A').replaceAll('1', 'B'))
    .join(' ');
}
