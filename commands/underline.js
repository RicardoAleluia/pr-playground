export const description = 'Draw a line under text';

export function run(args) {
  const text = args.join(' ');
  return `${text}\n${'='.repeat([...text].length)}`;
}
