export const description = 'Score a guess: bulls-cows <secret> <guess>';

export function run([secret, guess]) {
  if (!secret || secret.length !== guess?.length) throw new Error('expected a secret and a guess of the same length');
  const bulls = [...secret].filter((char, index) => char === guess[index]).length;
  const shared = [...new Set(secret)].reduce((total, char) => total + Math.min(secret.split(char).length, guess.split(char).length) - 1, 0);
  return `${bulls} bulls, ${shared - bulls} cows`;
}
