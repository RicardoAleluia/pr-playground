export const description = 'Reverse and add until a palindrome appears, up to 50 steps';

export function run([input]) {
  if (!/^[1-9]\d*$/.test(input ?? '')) throw new Error('expected a positive integer');
  const terms = [input];
  while (terms.length <= 50) {
    const reversed = [...terms.at(-1)].reverse().join('');
    if (terms.length > 1 && reversed === terms.at(-1)) return terms.join(' ');
    terms.push(String(BigInt(terms.at(-1)) + BigInt(reversed)));
  }
  return 'no palindrome in 50 steps';
}
