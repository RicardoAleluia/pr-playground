export const description = 'Convert text to camelCase';

export function run(args) {
  const text = args.join(' ');
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+(.)?/gu, (_, next) => (next ?? '').toUpperCase());
}
