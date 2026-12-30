export const description = 'Print text one character longer on each line';

export function run(args) {
  const chars = [...args.join(' ')];
  return chars.map((_, index) => chars.slice(0, index + 1).join('')).join('\n');
}
