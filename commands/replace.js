export const description = 'Replace text: replace <from> <to> <text>';

export function run([from, to, ...rest]) {
  if (!from || to === undefined) throw new Error('expected <from> <to> <text>');
  return rest.join(' ').split(from).join(to);
}
