export const description = 'List the acronyms in text';

export function run(args) {
  return [...new Set(args.join(' ').match(/(?<![\p{L}\d])\p{Lu}[\p{Lu}\d]+(?![\p{L}\d])/gu) ?? [])].join(' ') || 'none';
}
