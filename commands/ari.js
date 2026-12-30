export const description = 'Automated readability index of a text';

export function run(args) {
  const text = args.join(' ');
  const words = text.match(/[\p{L}\d'-]+/gu);
  if (!words) throw new Error('expected some words');
  const sentences = Math.max(1, (text.match(/[^.!?\s][^.!?]*/g) ?? []).length);
  const letters = words.join('').replace(/['-]/g, '').length;
  return (4.71 * (letters / words.length) + 0.5 * (words.length / sentences) - 21.43).toFixed(1);
}
