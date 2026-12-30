export const description = 'Frequency in hertz of a note such as A4 or C#5';

const semitones = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

export function run([input]) {
  const match = /^([A-G])([#b]?)(-?\d)$/.exec(input ?? '');
  if (!match) throw new Error('expected a note such as A4 or C#5');
  const step = semitones[match[1]] + (match[2] === '#' ? 1 : match[2] ? -1 : 0) + (Number(match[3]) - 4) * 12 - 9;
  return String(Number((440 * 2 ** (step / 12)).toFixed(2)));
}
