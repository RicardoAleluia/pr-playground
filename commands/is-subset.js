export const description = 'Check whether the first comma-separated list is in the second';

export function run([left, right]) {
  if (left === undefined || right === undefined) throw new Error('expected two lists such as a,b b,c');
  const other = new Set(right.split(','));
  return left.split(',').every((item) => other.has(item)) ? 'yes' : 'no';
}
