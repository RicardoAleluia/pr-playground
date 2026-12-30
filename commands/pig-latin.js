export const description = 'Translate words to Pig Latin';

const translate = (word) => {
  const [, start, rest] = /^([^aeiou]*)(.*)$/.exec(word);
  return start ? `${rest}${start}ay` : `${word}way`;
};

export function run(args) {
  return args.join(' ').toLowerCase().replace(/[a-z]+/g, translate);
}
