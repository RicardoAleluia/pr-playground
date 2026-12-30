export const description = 'Sort the keys of JSON objects';

const sort = (value) => {
  if (Array.isArray(value)) return value.map(sort);
  if (value === null || typeof value !== 'object') return value;
  return Object.fromEntries(Object.keys(value).sort().map((key) => [key, sort(value[key])]));
};

export function run(args) {
  try {
    return JSON.stringify(sort(JSON.parse(args.join(' '))));
  } catch {
    throw new Error('invalid JSON');
  }
}
