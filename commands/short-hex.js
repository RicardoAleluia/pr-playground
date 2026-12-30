export const description = 'Shorten a hex colour, or expand a short one';

export function run([color]) {
  const match = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color ?? '');
  if (!match) throw new Error('expected a colour such as #ffaa00 or #fa0');
  const digits = match[1].toLowerCase();
  if (digits.length === 3) return `#${digits.replace(/./g, '$&$&')}`;
  return `#${/^(.)\1(.)\2(.)\3$/.test(digits) ? digits[0] + digits[2] + digits[4] : digits}`;
}
