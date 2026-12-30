export const description = 'Cross out text with combining characters';

export function run(args) {
  return [...args.join(' ')].map((char) => `${char}\u0336`).join('');
}
