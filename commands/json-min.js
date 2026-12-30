export const description = 'Remove the whitespace from JSON';

export function run(args) {
  try {
    return JSON.stringify(JSON.parse(args.join(' ')));
  } catch {
    throw new Error('invalid JSON');
  }
}
