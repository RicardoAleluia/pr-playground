export const description = 'Read the first letter of each word';

export function run(args) {
  return (args.join(' ').match(/\S+/g) ?? []).map((word) => [...word][0]).join('');
}
