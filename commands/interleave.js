export const description = 'Alternate the characters of two words';

export function run([left, right]) {
  if (left === undefined || right === undefined) throw new Error('expected two words');
  const [a, b] = [[...left], [...right]];
  return Array.from({ length: Math.max(a.length, b.length) }, (_, index) => (a[index] ?? '') + (b[index] ?? '')).join('');
}
