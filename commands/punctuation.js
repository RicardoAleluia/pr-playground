export const description = 'Count punctuation marks';

export function run(args) {
  return String((args.join(' ').match(/\p{P}/gu) ?? []).length);
}
