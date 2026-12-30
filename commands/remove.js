export const description = 'Delete every occurrence: remove <needle> <text>';

export function run([needle, ...rest]) {
  if (!needle) throw new Error('expected <needle> <text>');
  return rest.join(' ').replaceAll(needle, '');
}
