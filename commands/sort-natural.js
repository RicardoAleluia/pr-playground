export const description = 'Sort text so that file2 comes before file10';

export function run(args) {
  return [...args].sort((a, b) => a.localeCompare(b, 'en', { numeric: true })).join(' ');
}
