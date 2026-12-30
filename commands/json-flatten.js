export const description = 'Flatten nested JSON into dotted keys';

const flatten = (value, prefix) => (value === null || typeof value !== 'object' || !Object.keys(value).length
  ? [[prefix, value]]
  : Object.entries(value).flatMap(([key, child]) => flatten(child, prefix ? `${prefix}.${key}` : key)));

export function run(args) {
  let value;
  try {
    value = JSON.parse(args.join(' '));
  } catch {
    throw new Error('invalid JSON');
  }
  if (value === null || typeof value !== 'object') throw new Error('expected an object or a list');
  return Object.keys(value).length ? JSON.stringify(Object.fromEntries(flatten(value, ''))) : '{}';
}
