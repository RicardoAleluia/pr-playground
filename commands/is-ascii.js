export const description = 'Check whether text uses only ASCII characters';

export function run(args) {
  return /^[\0-\u007f]*$/.test(args.join(' ')) ? 'yes' : 'no';
}
