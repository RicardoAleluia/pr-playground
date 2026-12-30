export const description = 'Join two comma-separated lists without repeats';

export function run([left, right]) {
  if (left === undefined || right === undefined) throw new Error('expected two lists such as a,b b,c');
  return [...new Set([...left.split(','), ...right.split(',')])].join(',');
}
