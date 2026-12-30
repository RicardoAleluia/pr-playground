export const description = 'Estimate the syllables of an English word';

export function run([word]) {
  if (!/^[a-z]+$/i.test(word ?? '')) throw new Error('expected a word');
  const groups = word.toLowerCase().replace(/(?:[^laeiouy]es|[^laeiouytd]ed|[^laeiouy]e)$/, '').match(/[aeiouy]+/g);
  return String(Math.max(1, groups?.length ?? 0));
}
