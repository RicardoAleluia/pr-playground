export const description = 'Mark a Wordle guess: wordle <answer> <guess>';

export function run([answer, guess]) {
  if (!/^[a-z]+$/i.test(answer ?? '') || !/^[a-z]+$/i.test(guess ?? '') || answer.length !== guess.length) throw new Error('expected two words of the same length');
  const [want, have] = [[...answer.toLowerCase()], [...guess.toLowerCase()]];
  const left = want.filter((letter, index) => letter !== have[index]);
  return have.map((letter, index) => {
    if (letter === want[index]) return '🟩';
    if (!left.includes(letter)) return '⬛';
    left.splice(left.indexOf(letter), 1);
    return '🟨';
  }).join('');
}
