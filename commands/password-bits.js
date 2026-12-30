export const description = 'Estimate password strength in bits, from length and characters';

export function run(args) {
  const text = args.join(' ');
  if (!text) throw new Error('expected a password');
  const pool = [[/[a-z]/, 26], [/[A-Z]/, 26], [/\d/, 10], [/[^A-Za-z\d]/, 33]]
    .reduce((total, [pattern, size]) => total + (pattern.test(text) ? size : 0), 0);
  const bits = Math.round([...text].length * Math.log2(pool));
  const level = bits < 40 ? 'weak' : bits < 70 ? 'fair' : 'strong';
  return `${bits} bits, ${level}`;
}
