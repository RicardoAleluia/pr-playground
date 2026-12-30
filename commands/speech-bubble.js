export const description = 'Put text in a speech bubble';

export function run(args) {
  const text = args.join(' ');
  const width = [...text].length + 2;
  return ` ${'_'.repeat(width)}\n( ${text} )\n ${'-'.repeat(width)}\n  \\`;
}
