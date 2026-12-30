export const description = 'Sort words alphabetically';

export function run(args) {
  return [...args].sort((a, b) => a.localeCompare(b)).join(' ');
}
