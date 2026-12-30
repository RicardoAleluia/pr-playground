export const description = 'Compare two texts line by line';

export function run([before, after]) {
  if (before === undefined || after === undefined) throw new Error('expected two texts');
  const [a, b] = [before.split('\n'), after.split('\n')];
  if (a.length * b.length > 4_000_000) throw new Error('the texts are too long');
  const size = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i -= 1) {
    for (let j = b.length - 1; j >= 0; j -= 1) size[i][j] = a[i] === b[j] ? size[i + 1][j + 1] + 1 : Math.max(size[i + 1][j], size[i][j + 1]);
  }
  const output = [];
  let [i, j] = [0, 0];
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      output.push(`  ${a[i]}`);
      i += 1;
      j += 1;
    } else if (j >= b.length || (i < a.length && size[i + 1][j] >= size[i][j + 1])) {
      output.push(`- ${a[i]}`);
      i += 1;
    } else {
      output.push(`+ ${b[j]}`);
      j += 1;
    }
  }
  return output.join('\n');
}
