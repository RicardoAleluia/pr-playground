export const description = 'Invert a hex colour';

export function run([color]) {
  if (!/^#?[0-9a-f]{6}$/i.test(color ?? '')) throw new Error('expected a colour such as #ff8800');
  return `#${(0xffffff - Number.parseInt(color.replace('#', ''), 16)).toString(16).padStart(6, '0')}`;
}
