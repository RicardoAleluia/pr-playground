export const description = 'Longest common subsequence of two words';

export function run([left, right]) {
  if (left === undefined || right === undefined) throw new Error('expected two words');
  let previous = Array(right.length + 1).fill('');
  for (const char of left) {
    const current = [''];
    for (let column = 1; column <= right.length; column += 1) {
      const [above, beside] = [previous[column], current[column - 1]];
      if (char === right[column - 1]) current.push(previous[column - 1] + char);
      else current.push(above.length >= beside.length ? above : beside);
    }
    previous = current;
  }
  return previous.at(-1);
}
