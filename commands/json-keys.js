export const description = 'List every path in a JSON document';

const paths = (value, prefix) => {
  if (value === null || typeof value !== 'object') return [];
  return Object.entries(value).flatMap(([key, child]) => [`${prefix}${key}`, ...paths(child, `${prefix}${key}.`)]);
};

export function run(args) {
  let value;
  try {
    value = JSON.parse(args.join(' '));
  } catch {
    throw new Error('invalid JSON');
  }
  return paths(value, '').join('\n') || 'none';
}
