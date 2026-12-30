export const description = 'Plural of an English noun';

const irregular = {
  child: 'children', foot: 'feet', goose: 'geese', man: 'men', mouse: 'mice',
  person: 'people', tooth: 'teeth', woman: 'women', sheep: 'sheep', fish: 'fish',
};

export function run([word]) {
  if (!word) throw new Error('expected a word');
  if (Object.hasOwn(irregular, word)) return irregular[word];
  if (/[^aeiou]y$/.test(word)) return word.replace(/y$/, 'ies');
  return /(?:s|x|z|ch|sh)$/.test(word) ? `${word}es` : `${word}s`;
}
