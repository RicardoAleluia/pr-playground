export const description = 'Check whether two words are anagrams';

const key = (word) => [...word.toLowerCase()].sort().join('');

export function run(args) {
  if (args.length !== 2) throw new Error('expected two words');
  return key(args[0]) === key(args[1]) ? 'yes' : 'no';
}
