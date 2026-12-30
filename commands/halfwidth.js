export const description = 'Convert full-width characters to plain ones';

export function run(args) {
  return args
    .join(' ')
    .replace(/[\uff01-\uff5e]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0xfee0))
    .replace(/\u3000/g, ' ');
}
