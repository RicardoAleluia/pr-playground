export const description = 'Convert text to lower case';

export function run(args) {
  const text = args.join(' ');
  return text.toLowerCase();
}
