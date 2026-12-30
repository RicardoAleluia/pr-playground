export const description = 'Wrap text in double quotes, escaping inner ones';

export function run(args) {
  return `"${args.join(' ').replace(/["\\]/g, '\\$&')}"`;
}
