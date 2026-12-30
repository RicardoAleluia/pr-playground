export const description = 'Table of contents of a Markdown text';

export function run(args) {
  const headings = [...args.join('\n').replace(/^```[\s\S]*?^```/gm, '').matchAll(/^(#{1,6})\s+(.+?)\s*#*$/gm)];
  if (!headings.length) return 'none';
  const top = Math.min(...headings.map(([, marks]) => marks.length));
  return headings.map(([, marks, title]) => {
    const anchor = title.toLowerCase().replace(/[^\p{L}\d\s_-]/gu, '').replace(/\s/g, '-');
    return `${'  '.repeat(marks.length - top)}- [${title}](#${anchor})`;
  }).join('\n');
}
