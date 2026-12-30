export const description = 'Check whether two words share the same letter pattern';

export function run([left, right]) {
  if (!left || !right) throw new Error('expected two words');
  const pattern = (word) => [...word].map((char) => word.indexOf(char)).join(',');
  return pattern(left) === pattern(right) ? 'yes' : 'no';
}
