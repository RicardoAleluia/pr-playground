export const description = 'Share of distinct words in a text';

export function run(args) {
  const words = args.join(' ').toLowerCase().match(/[\p{L}\d'-]+/gu);
  if (!words) throw new Error('expected some words');
  return `${Number(((new Set(words).size / words.length) * 100).toFixed(1))}%`;
}
