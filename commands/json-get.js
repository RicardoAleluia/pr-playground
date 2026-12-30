export const description = 'Read a value from JSON: json-get <path> <json>';

export function run([path, ...rest]) {
  let value;
  try {
    value = JSON.parse(rest.join(' '));
  } catch {
    throw new Error('expected <path> <json>');
  }
  for (const key of path.split('.')) {
    if (value === null || typeof value !== 'object' || !Object.hasOwn(value, key)) throw new Error(`"${key}" not found`);
    value = value[key];
  }
  return typeof value === 'string' ? value : JSON.stringify(value);
}
