export const description = 'Convert text to kebab-case';

export function run(args) {
  const text = args.join(' ');
  return text
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    .toLowerCase();
}
