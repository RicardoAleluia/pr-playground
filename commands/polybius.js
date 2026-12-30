export const description = 'Encode text with a 5x5 Polybius square (J becomes I)';

const alphabet = 'abcdefghiklmnopqrstuvwxyz';

export function run(args) {
  const letters = args.join('').toLowerCase().replaceAll('j', 'i').match(/[a-z]/g) ?? [];
  return letters.map((letter) => {
    const index = alphabet.indexOf(letter);
    return `${Math.floor(index / 5) + 1}${(index % 5) + 1}`;
  }).join(' ');
}
