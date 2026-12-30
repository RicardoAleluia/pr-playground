export const description = 'Convert text to COBOL-CASE';

export function run(args) {
  return (args.join(' ').replace(/([a-z\d])([A-Z])/g, '$1 $2').match(/[\p{L}\d]+/gu) ?? []).join('-').toUpperCase();
}
