export const description = 'Flesch reading ease of an English text';

const syllables = (word) => Math.max(1, word.toLowerCase().replace(/(?:[^laeiouy]es|[^laeiouytd]ed|[^laeiouy]e)$/, '').match(/[aeiouy]+/g)?.length ?? 0);

export function run(args) {
  const text = args.join(' ');
  const words = text.match(/[a-z']+/gi);
  if (!words) throw new Error('expected some words');
  const sentences = Math.max(1, (text.match(/[^.!?\s][^.!?]*/g) ?? []).length);
  const beats = words.reduce((total, word) => total + syllables(word), 0);
  return (206.835 - 1.015 * (words.length / sentences) - 84.6 * (beats / words.length)).toFixed(1);
}
