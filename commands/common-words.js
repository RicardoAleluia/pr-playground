export const description = 'List the words that two texts share';

export function run([left, right]) {
  if (left === undefined || right === undefined) throw new Error('expected two texts');
  const split = (text) => text.toLowerCase().match(/[\p{L}\d'-]+/gu) ?? [];
  const other = new Set(split(right));
  return [...new Set(split(left))].filter((word) => other.has(word)).join(' ') || 'none';
}
