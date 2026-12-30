export const description = 'Longest suffix shared by all words';

export function run(words) {
  if (!words.length) throw new Error('expected one or more words');
  let suffix = words[0];
  while (!words.every((word) => word.endsWith(suffix))) suffix = suffix.slice(1);
  return suffix;
}
