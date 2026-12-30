export const description = 'Split text into lines: split <separator> <text>';

export function run([separator, ...rest]) {
  if (!separator) throw new Error('expected <separator> <text>');
  return rest.join(' ').split(separator).join('\n');
}
