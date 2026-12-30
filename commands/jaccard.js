export const description = 'Jaccard similarity of two comma-separated lists';

export function run([left, right]) {
  if (left === undefined || right === undefined) throw new Error('expected two lists such as a,b b,c');
  const [a, b] = [new Set(left.split(',')), new Set(right.split(','))];
  const shared = [...a].filter((item) => b.has(item)).length;
  return String(Number((shared / (a.size + b.size - shared)).toFixed(4)));
}
