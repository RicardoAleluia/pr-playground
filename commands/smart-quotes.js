export const description = 'Convert straight quotes to curly quotes';

export function run(args) {
  return args
    .join(' ')
    .replace(/(^|[\s([{])"/g, '$1“')
    .replace(/"/g, '”')
    .replace(/(^|[\s([{“])'/g, '$1‘')
    .replace(/'/g, '’');
}
