export const description = 'Convert text to Train-Case';

export function run(args) {
  const words = args.join(' ').replace(/([a-z\d])([A-Z])/g, '$1 $2').match(/[\p{L}\d]+/gu) ?? [];
  return words.map((word) => word[0].toUpperCase() + word.slice(1).toLowerCase()).join('-');
}
