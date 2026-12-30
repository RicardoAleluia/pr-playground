export const description = 'Draw a box around text';

export function run(args) {
  const text = args.join(' ');
  const line = `+${'-'.repeat([...text].length + 2)}+`;
  return `${line}\n| ${text} |\n${line}`;
}
