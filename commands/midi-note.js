export const description = 'Note name of a MIDI number';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isSafeInteger(value) || value < 0) throw new Error('expected a whole number');
  return value;
};

const names = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export function run([input]) {
  const key = parse(input);
  if (key > 127) throw new Error('expected a number from 0 to 127');
  return `${names[key % 12]}${Math.floor(key / 12) - 1}`;
}
