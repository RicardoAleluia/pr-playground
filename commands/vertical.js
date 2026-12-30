export const description = 'Print one character per line';

export function run(args) {
  return [...args.join(' ')].join('\n');
}
