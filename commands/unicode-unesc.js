export const description = 'Decode \\u escapes';

export function run(args) {
  return args.join(' ').replace(/\\u([0-9a-f]{4})/gi, (_, code) => String.fromCharCode(Number.parseInt(code, 16)));
}
