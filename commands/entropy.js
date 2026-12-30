export const description = 'Shannon entropy of text in bits per character';

export function run(args) {
  const chars = [...args.join(' ')];
  if (!chars.length) throw new Error('expected some text');
  const counts = new Map();
  for (const char of chars) counts.set(char, (counts.get(char) ?? 0) + 1);
  const bits = [...counts.values()].reduce((total, count) => total - (count / chars.length) * Math.log2(count / chars.length), 0);
  return String(Number(bits.toFixed(4)));
}
