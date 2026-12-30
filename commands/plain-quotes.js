export const description = 'Convert curly quotes to straight quotes';

export function run(args) {
  return args.join(' ').replace(/[“”„]/g, '"').replace(/[‘’‚]/g, "'");
}
