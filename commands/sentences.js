export const description = 'Count sentences';

export function run(args) {
  return String((args.join(' ').match(/[^.!?\s][^.!?]*/g) ?? []).length);
}
