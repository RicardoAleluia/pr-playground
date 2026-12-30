export const description = 'Pretty-print JSON';

export function run(args) {
  const text = args.join(' ');
  return JSON.stringify(JSON.parse(text), null, 2);
}
