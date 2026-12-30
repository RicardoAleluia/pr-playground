export const description = 'Write letters as the digits of a phone keypad';

export function run(args) {
  return args.join(' ').toLowerCase().replace(/[a-z]/g, (letter) => '22233344455566677778889999'[letter.charCodeAt(0) - 97]);
}
