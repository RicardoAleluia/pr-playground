export const description = 'Title of an HTML page';

export function run(args) {
  const match = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(args.join(' '));
  if (!match) throw new Error('no title found');
  return match[1].trim().replace(/\s+/g, ' ');
}
