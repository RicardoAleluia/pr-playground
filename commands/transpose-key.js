export const description = 'Transpose chords: transpose-key <semitones> <chords>';

const names = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const flats = { Db: 'C#', Eb: 'D#', Gb: 'F#', Ab: 'G#', Bb: 'A#' };

export function run([amount, ...chords]) {
  const shift = Number(amount);
  if (!Number.isInteger(shift) || !chords.length) throw new Error('expected <semitones> <chords>');
  return chords.map((chord) => {
    const match = /^([A-G][#b]?)(.*)$/.exec(chord);
    const index = names.indexOf(flats[match?.[1]] ?? match?.[1]);
    if (index === -1) throw new Error(`unknown chord ${chord}`);
    return names[(((index + shift) % 12) + 12) % 12] + match[2];
  }).join(' ');
}
