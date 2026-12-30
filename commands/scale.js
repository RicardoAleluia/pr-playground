export const description = 'Notes of a scale: scale <root> [major|minor|pentatonic|blues]';

const names = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const steps = { major: [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10], pentatonic: [0, 2, 4, 7, 9], blues: [0, 3, 5, 6, 7, 10] };

export function run([root, kind = 'major']) {
  const start = names.indexOf(root);
  if (start === -1 || !Object.hasOwn(steps, kind)) throw new Error(`expected <root> [${Object.keys(steps).join('|')}]`);
  return steps[kind].map((step) => names[(start + step) % 12]).join(' ');
}
