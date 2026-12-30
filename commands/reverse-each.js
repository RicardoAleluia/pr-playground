export const description = 'Reverse the letters of each word';

export function run(args) {
  return args.join(' ').replace(/\S+/g, (word) => [...word].reverse().join(''));
}
