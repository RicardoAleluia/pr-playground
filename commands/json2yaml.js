export const description = 'Convert JSON to YAML';

const plain = /^(?!(?:true|false|null|yes|no|on|off|~)$)[A-Za-z_][\w ./-]*(?<! )$/i;
const scalar = (value) => (typeof value === 'string' && plain.test(value) ? value : JSON.stringify(value));
const write = (value, indent) => {
  if (value === null || typeof value !== 'object') return ` ${scalar(value)}`;
  const entries = Object.entries(value);
  if (!entries.length) return Array.isArray(value) ? ' []' : ' {}';
  return entries.map(([key, child]) => `\n${indent}${Array.isArray(value) ? '-' : `${scalar(key)}:`}${write(child, `${indent}  `)}`).join('');
};

export function run(args) {
  try {
    return write(JSON.parse(args.join(' ')), '').trim();
  } catch {
    throw new Error('invalid JSON');
  }
}
