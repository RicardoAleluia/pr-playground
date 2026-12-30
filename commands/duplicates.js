export const description = 'List the items that appear more than once';

export function run(items) {
  return [...new Set(items.filter((item, index) => items.indexOf(item) !== index))].join(' ') || 'none';
}
