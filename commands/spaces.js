export const description = 'Count whitespace characters';

export function run(args) {
  return String((args.join(' ').match(/\s/g) ?? []).length);
}
