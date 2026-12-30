export const description = 'Merge JSON objects deeply, later ones win';

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const merge = (left, right) => {
  if (!isObject(left) || !isObject(right)) return right;
  const output = new Map(Object.entries(left));
  for (const [key, value] of Object.entries(right)) output.set(key, output.has(key) ? merge(output.get(key), value) : value);
  return Object.fromEntries(output);
};

export function run(args) {
  let values;
  try {
    values = args.map((arg) => JSON.parse(arg));
  } catch {
    throw new Error('invalid JSON');
  }
  if (!values.length || !values.every(isObject)) throw new Error('expected one or more JSON objects');
  return JSON.stringify(values.reduce(merge));
}
