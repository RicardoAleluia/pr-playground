export const description = 'Write text in Braille';

const cells = [...'⠁⠃⠉⠙⠑⠋⠛⠓⠊⠚⠅⠇⠍⠝⠕⠏⠟⠗⠎⠞⠥⠧⠺⠭⠽⠵'];

export function run(args) {
  return args.join(' ').toLowerCase().replace(/[a-z]/g, (letter) => cells[letter.charCodeAt(0) - 97]);
}
