export const description = 'Longest common substring of two words';

export function run([left, right]) {
  if (left === undefined || right === undefined) throw new Error('expected two words');
  for (let length = left.length; length > 0; length -= 1) {
    for (let start = 0; start + length <= left.length; start += 1) {
      const part = left.slice(start, start + length);
      if (right.includes(part)) return part;
    }
  }
  return '';
}
