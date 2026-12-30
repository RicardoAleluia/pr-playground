export const description = 'Swap the first sounds of two words';

export function run([first, second]) {
  const [left, right] = [first, second].map((word) => /^([^aeiou]*)([aeiou].*)$/i.exec(word ?? ''));
  if (!left || !right) throw new Error('expected two words with vowels');
  return `${right[1]}${left[2]} ${left[1]}${right[2]}`;
}
