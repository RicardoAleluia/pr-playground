export const description = 'Write letters and digits inside circles';

const shift = (char, first, target) => String.fromCodePoint(char.charCodeAt(0) - first.charCodeAt(0) + target);

export function run(args) {
  return args
    .join(' ')
    .replace(/[A-Z]/g, (char) => shift(char, 'A', 0x24b6))
    .replace(/[a-z]/g, (char) => shift(char, 'a', 0x24d0))
    .replace(/[1-9]/g, (char) => shift(char, '1', 0x2460))
    .replace(/0/g, '⓪');
}
