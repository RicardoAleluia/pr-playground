export const description = 'Convert a flat JSON object to a URL query string';

export function run(args) {
  let value;
  try {
    value = JSON.parse(args.join(' '));
  } catch {
    throw new Error('invalid JSON');
  }
  if (value === null || typeof value !== 'object' || Object.values(value).some((item) => typeof item === 'object')) throw new Error('expected a flat object');
  return String(new URLSearchParams(value));
}
