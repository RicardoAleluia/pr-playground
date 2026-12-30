export const description = 'Add "a" or "an" before a word';

const an = /^(?:[aeiou]|hour|honest|honou?r|heir)/i;
const a = /^(?:uni(?!n|m)|us[aeiu]|eu|one|once|ut[ei])/i;

export function run(args) {
  const text = args.join(' ').trim();
  if (!text) throw new Error('expected a word');
  return `${an.test(text) && !a.test(text) ? 'an' : 'a'} ${text}`;
}
