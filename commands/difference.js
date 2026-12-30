export const description = 'Items of the first comma-separated list not in the second';

export function run([left, right]) {
  if (left === undefined || right === undefined) throw new Error('expected two lists such as a,b b,c');
  const other = new Set(right.split(','));
  return [...new Set(left.split(','))].filter((item) => !other.has(item)).join(',') || 'none';
}
