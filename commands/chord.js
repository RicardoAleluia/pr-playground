export const description = 'Notes of a chord such as C, Am, G7 or Dmaj7';

const names = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const shapes = { '': [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], maj7: [0, 4, 7, 11], m7: [0, 3, 7, 10], dim: [0, 3, 6], aug: [0, 4, 8], sus4: [0, 5, 7], sus2: [0, 2, 7] };

export function run([input]) {
  const match = /^([A-G]#?)(.*)$/.exec(input ?? '');
  const root = names.indexOf(match?.[1]);
  if (root === -1 || !Object.hasOwn(shapes, match[2])) throw new Error('expected a chord such as C, F#m or G7');
  return shapes[match[2]].map((step) => names[(root + step) % 12]).join(' ');
}
