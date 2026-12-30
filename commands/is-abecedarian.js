export const description = 'Check whether the letters of a word are in alphabetical order';

export function run([word]) {
  if (!/^[a-z]+$/i.test(word ?? '')) throw new Error('expected a word');
  const letters = [...word.toLowerCase()];
  return letters.every((letter, index) => index === 0 || letters[index - 1] <= letter) ? 'yes' : 'no';
}
