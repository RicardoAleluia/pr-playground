export const description = 'LIX readability score of a text, in any language';

export function run(args) {
  const text = args.join(' ');
  const words = text.match(/[\p{L}\d'-]+/gu);
  if (!words) throw new Error('expected some words');
  const sentences = Math.max(1, (text.match(/[^.!?\s][^.!?]*/g) ?? []).length);
  const long = words.filter((word) => word.length > 6).length;
  return (words.length / sentences + (100 * long) / words.length).toFixed(1);
}
