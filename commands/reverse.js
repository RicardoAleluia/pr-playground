export const description = 'Reverse text';

export function run(args) {
  const text = args.join(' ');
  return [...text].reverse().join('');
}
