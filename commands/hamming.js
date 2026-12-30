export const description = 'Hamming distance between two words';

export function run([a = '', b = '']) {
  if (!a || a.length !== b.length) throw new Error('expected two words of the same length');
  return String([...a].filter((char, index) => char !== b[index]).length);
}
