export const description = 'Hide text in the "p" language: hello becomes hepellopo';

export function run(args) {
  return args.join(' ').replace(/[aeiou]+/gi, (vowels) => `${vowels}p${vowels.toLowerCase()}`);
}
