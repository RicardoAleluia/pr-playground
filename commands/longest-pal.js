export const description = 'Longest palindrome inside a word';

export function run([word]) {
  if (!word) throw new Error('expected a word');
  let best = word[0];
  for (let center = 0; center < word.length; center += 1) {
    for (const width of [0, 1]) {
      let [left, right] = [center, center + width];
      while (left >= 0 && right < word.length && word[left] === word[right]) {
        left -= 1;
        right += 1;
      }
      if (right - left - 1 > best.length) best = word.slice(left + 1, right);
    }
  }
  return best;
}
