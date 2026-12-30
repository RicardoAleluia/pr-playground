export const description = 'Count digits';

export function run(args) {
  return String((args.join(' ').match(/\d/g) ?? []).length);
}
