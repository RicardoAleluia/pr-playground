export const description = 'How often a word appears: keyword-density <word> <text>';

export function run([keyword, ...rest]) {
  const words = rest.join(' ').toLowerCase().match(/[\p{L}\d'-]+/gu);
  if (!keyword || !words) throw new Error('expected <word> <text>');
  const count = words.filter((word) => word === keyword.toLowerCase()).length;
  return `${count} of ${words.length} (${Number(((count / words.length) * 100).toFixed(1))}%)`;
}
