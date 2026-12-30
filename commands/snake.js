export const description = 'Convert text to snake_case';

export function run(args) {
  const text = args.join(' ');
  return text
    .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
    .replace(/[\s-]+/g, '_')
    .toLowerCase();
}
