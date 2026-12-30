export const description = 'Average word length';

export function run(args) {
  const words = args.join(' ').match(/\p{L}+/gu);
  if (!words) throw new Error('expected some words');
  return String(Number((words.reduce((total, word) => total + [...word].length, 0) / words.length).toFixed(2)));
}
