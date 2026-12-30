export const description = 'Check whether text is a palindrome';

export function run(args) {
  const clean = args.join('').normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g, '');
  if (!clean) throw new Error('expected some text');
  return clean === [...clean].reverse().join('') ? 'yes' : 'no';
}
