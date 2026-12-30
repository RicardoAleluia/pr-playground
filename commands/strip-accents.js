export const description = 'Remove accents from text';

export function run(args) {
  const text = args.join(' ');
  return text.normalize('NFD').replace(/\p{M}/gu, '');
}
