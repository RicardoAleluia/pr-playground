export const description = 'Put a number before each line';

export function run(args) {
  const lines = args.join('\n').split('\n');
  const width = String(lines.length).length;
  return lines.map((line, index) => `${String(index + 1).padStart(width)}  ${line}`).join('\n');
}
