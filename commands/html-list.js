export const description = 'Build an HTML list from items';

const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

export function run(items) {
  if (!items.length) throw new Error('expected one or more items');
  return `<ul>\n${items.map((item) => `  <li>${escape(item)}</li>`).join('\n')}\n</ul>`;
}
