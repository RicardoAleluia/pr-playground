export const description = 'Rock, paper, scissors: rps <first> <second>';

const beats = { rock: 'scissors', paper: 'rock', scissors: 'paper' };

export function run(args) {
  const [first, second] = args.map((arg) => arg.toLowerCase());
  if (!Object.hasOwn(beats, first ?? '') || !Object.hasOwn(beats, second ?? '')) throw new Error('expected rock, paper or scissors, twice');
  if (first === second) return 'draw';
  return `${beats[first] === second ? first : second} wins`;
}
