export const description = 'One field from a list of objects: json-pluck <field> <json>';

export function run([field, ...rest]) {
  let value;
  try {
    value = JSON.parse(rest.join(' '));
  } catch {
    throw new Error('expected <field> <json>');
  }
  if (!Array.isArray(value)) throw new Error('expected a list of objects');
  return value.filter((item) => item && Object.hasOwn(item, field))
    .map((item) => (typeof item[field] === 'string' ? item[field] : JSON.stringify(item[field])))
    .join('\n') || 'none';
}
