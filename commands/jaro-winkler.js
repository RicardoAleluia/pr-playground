export const description = 'Jaro-Winkler similarity of two words, from 0 to 1';

export function run([a, b]) {
  if (!a || !b) throw new Error('expected two words');
  const reach = Math.max(0, Math.floor(Math.max(a.length, b.length) / 2) - 1);
  const used = Array(b.length).fill(false);
  const left = [...a.split('').keys()].filter((index) => {
    for (let other = Math.max(0, index - reach); other <= Math.min(b.length - 1, index + reach); other += 1) {
      if (!used[other] && a[index] === b[other]) {
        used[other] = true;
        return true;
      }
    }
    return false;
  }).map((index) => a[index]);
  const right = b.split('').filter((_, index) => used[index]);
  if (!left.length) return '0';
  const swaps = left.filter((char, index) => char !== right[index]).length / 2;
  const jaro = (left.length / a.length + left.length / b.length + (left.length - swaps) / left.length) / 3;
  let prefix = 0;
  while (prefix < 4 && prefix < a.length && a[prefix] === b[prefix]) prefix += 1;
  return String(Number((jaro + prefix * 0.1 * (1 - jaro)).toFixed(4)));
}
