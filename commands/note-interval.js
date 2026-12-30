export const description = 'Interval between two notes such as C and G';

const names = { C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11 };
const intervals = ['unison', 'minor second', 'major second', 'minor third', 'major third', 'perfect fourth', 'tritone',
  'perfect fifth', 'minor sixth', 'major sixth', 'minor seventh', 'major seventh'];

export function run([from, to]) {
  if (!Object.hasOwn(names, from ?? '') || !Object.hasOwn(names, to ?? '')) throw new Error('expected two notes such as C G');
  return intervals[(names[to] - names[from] + 12) % 12];
}
