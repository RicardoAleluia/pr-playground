export const description = 'Count upper case letters';

export function run(args) {
  return String((args.join(' ').match(/\p{Lu}/gu) ?? []).length);
}
