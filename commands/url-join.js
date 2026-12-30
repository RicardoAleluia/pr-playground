export const description = 'Resolve a link against a page: url-join <page> <link>';

export function run([page, link]) {
  if (link === undefined || !URL.canParse(link, page)) throw new Error('expected <page> <link>');
  return new URL(link, page).href;
}
