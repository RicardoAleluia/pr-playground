export const description = 'List the letters A-Z that text does not use';

export function run(args) {
  const used = new Set(args.join('').toLowerCase());
  return [...'abcdefghijklmnopqrstuvwxyz'].filter((letter) => !used.has(letter)).join('') || 'none';
}
