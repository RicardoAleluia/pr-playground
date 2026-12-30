export const description = 'Make spaces, tabs and invisible characters visible';

export function run(args) {
  return args.join(' ')
    .replace(/ /g, '·')
    .replace(/\t/g, '→')
    .replace(/\n/g, '↵\n')
    .replace(/[\u00a0\u00ad\u200b-\u200f\u2060\ufeff]/g, (char) => `<U+${char.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0')}>`);
}
