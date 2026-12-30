export const description = 'Count letters, ignoring everything else';

export function run(args) {
  return String((args.join(' ').match(/\p{L}/gu) ?? []).length);
}
