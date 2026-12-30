export const description = 'Expand run-length encoded text';

export function run(args) {
  const text = args.join(' ');
  return text.replace(/(\d+)(\D)/g, (_, count, char) => char.repeat(Number(count)));
}
