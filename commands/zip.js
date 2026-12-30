export const description = 'Pair the items of two comma-separated lists';

export function run([left, right]) {
  if (left === undefined || right === undefined) throw new Error('expected two lists such as a,b 1,2');
  const [a, b] = [left.split(','), right.split(',')];
  if (a.length !== b.length) throw new Error('lists must have the same length');
  return a.map((item, index) => `${item}=${b[index]}`).join(' ');
}
