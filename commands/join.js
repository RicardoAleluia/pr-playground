export const description = 'Join items: join <separator> <items>';

export function run([separator, ...items]) {
  if (separator === undefined) throw new Error('expected <separator> <items>');
  return items.join(separator);
}
