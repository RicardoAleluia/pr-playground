export const description = 'List the items that appear exactly once';

export function run(items) {
  return items.filter((item) => items.indexOf(item) === items.lastIndexOf(item)).join(' ') || 'none';
}
