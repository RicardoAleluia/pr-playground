export const description = 'Count characters';

export function run(args) {
  const text = args.join(' ');
  return String([...text].length);
}
