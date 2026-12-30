export const description = 'Items found in only one of two comma-separated lists';

export function run([left, right]) {
  if (left === undefined || right === undefined) throw new Error('expected two lists such as a,b b,c');
  const [a, b] = [new Set(left.split(',')), new Set(right.split(','))];
  return [...[...a].filter((item) => !b.has(item)), ...[...b].filter((item) => !a.has(item))].join(',') || 'none';
}
