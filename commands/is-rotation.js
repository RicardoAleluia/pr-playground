export const description = 'Check whether one word is a rotation of another';

export function run([left, right]) {
  if (!left || !right) throw new Error('expected two words');
  return left.length === right.length && (left + left).includes(right) ? 'yes' : 'no';
}
