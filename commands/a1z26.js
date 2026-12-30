export const description = 'Replace letters with their position in the alphabet';

export function run(args) {
  return args
    .join(' ')
    .toLowerCase()
    .split(/\s+/)
    .map((word) => (word.match(/[a-z]/g) ?? []).map((letter) => letter.charCodeAt(0) - 96).join('-'))
    .join(' ');
}
