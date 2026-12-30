export const description = 'Longest prefix shared by all words';

export function run(words) {
  if (!words.length) throw new Error('expected one or more words');
  let prefix = words[0];
  while (!words.every((word) => word.startsWith(prefix))) prefix = prefix.slice(0, -1);
  return prefix;
}
