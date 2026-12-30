export const description = 'Rebuild nested JSON from dotted keys';

export function run(args) {
  let flat;
  try {
    flat = JSON.parse(args.join(' '));
  } catch {
    throw new Error('invalid JSON');
  }
  if (flat === null || typeof flat !== 'object' || Array.isArray(flat)) throw new Error('expected an object');
  const root = Object.create(null);
  for (const [path, value] of Object.entries(flat)) {
    const keys = path.split('.');
    let node = root;
    for (const key of keys.slice(0, -1)) {
      node[key] ??= Object.create(null);
      node = node[key];
      if (typeof node !== 'object') throw new Error(`"${key}" is both a value and a group`);
    }
    node[keys.at(-1)] = value;
  }
  return JSON.stringify(root);
}
