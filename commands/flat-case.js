export const description = 'Convert text to flatcase';

export function run(args) {
  return (args.join(' ').match(/[\p{L}\d]+/gu) ?? []).join('').toLowerCase();
}
