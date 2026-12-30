export const description = 'Keep the items that contain text: grep <text> <items>';

export function run([needle, ...items]) {
  if (!needle) throw new Error('expected <text> <items>');
  return items.filter((item) => item.includes(needle)).join('\n') || 'none';
}
