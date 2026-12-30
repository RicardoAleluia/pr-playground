export const description = 'Extension of a file name';

export function run(args) {
  return /[^\\/.][^\\/]*\.([^\\/.]+)$/.exec(args.join(' '))?.[1] ?? 'none';
}
