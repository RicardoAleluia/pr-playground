export const description = 'Every pair from two comma-separated lists';

export function run([left, right]) {
  if (left === undefined || right === undefined) throw new Error('expected two lists such as a,b 1,2');
  return left.split(',').flatMap((a) => right.split(',').map((b) => `${a}-${b}`)).join(' ');
}
