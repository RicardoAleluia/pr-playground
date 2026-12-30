export const description = 'Show the guessed letters of a word: hangman <word> <letters>';

export function run([word, letters = '']) {
  if (!word) throw new Error('expected <word> <letters>');
  const guessed = letters.toLowerCase();
  return [...word].map((char) => (!/\p{L}/u.test(char) || guessed.includes(char.toLowerCase()) ? char : '_')).join(' ');
}
