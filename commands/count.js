export const description = 'Count occurrences: count <needle> <text>';

export function run([needle, ...rest]) {
  if (!needle) throw new Error('expected something to look for');
  return String(rest.join(' ').split(needle).length - 1);
}
