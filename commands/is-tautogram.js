export const description = 'Check whether all words start with the same letter';

export function run(args) {
  const words = args.join(' ').toLowerCase().match(/[\p{L}\d'-]+/gu);
  if (!words) throw new Error('expected some words');
  return new Set(words.map((word) => word[0])).size === 1 ? 'yes' : 'no';
}
