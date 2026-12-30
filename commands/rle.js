export const description = 'Compress text with run-length encoding';

export function run(args) {
  const text = args.join(' ');
  return text.replace(/(\D)\1*/g, (run, char) => `${run.length}${char}`);
}
