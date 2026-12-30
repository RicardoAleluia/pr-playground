export const description = 'Score a word with English Scrabble tiles';

const points = { aeilnorstu: 1, dg: 2, bcmp: 3, fhvwy: 4, k: 5, jx: 8, qz: 10 };

export function run([word]) {
  if (!/^[a-z]+$/i.test(word ?? '')) throw new Error('expected a word with only letters');
  return String([...word.toLowerCase()].reduce(
    (total, letter) => total + Object.entries(points).find(([letters]) => letters.includes(letter))[1],
    0,
  ));
}
