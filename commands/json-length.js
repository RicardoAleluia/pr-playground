export const description = 'Number of items in a JSON list or keys in an object';

export function run(args) {
  let value;
  try {
    value = JSON.parse(args.join(' '));
  } catch {
    throw new Error('invalid JSON');
  }
  if (value === null || typeof value !== 'object') throw new Error('expected an object or a list');
  return String(Object.keys(value).length);
}
