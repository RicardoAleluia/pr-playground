export const description = 'Convert text to full-width characters';

export function run(args) {
  return args
    .join(' ')
    .replace(/[!-~]/g, (char) => String.fromCharCode(char.charCodeAt(0) + 0xfee0))
    .replace(/ /g, '\u3000');
}
