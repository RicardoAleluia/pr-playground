export const description = 'Check whether text is valid JSON';

export function run(args) {
  try {
    JSON.parse(args.join(' '));
    return 'yes';
  } catch {
    return 'no';
  }
}
