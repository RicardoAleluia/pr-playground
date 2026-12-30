export const description = 'Type of a JSON value';

export function run(args) {
  let value;
  try {
    value = JSON.parse(args.join(' '));
  } catch {
    throw new Error('invalid JSON');
  }
  if (value === null) return 'null';
  return Array.isArray(value) ? 'array' : typeof value;
}
