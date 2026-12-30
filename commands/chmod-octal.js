export const description = 'Convert permissions such as rwxr-xr-x to octal';

export function run([input]) {
  const match = /^[-dl]?((?:[r-][w-][x-]){3})$/.exec(input ?? '');
  if (!match) throw new Error('expected permissions such as rwxr-xr-x');
  return match[1].match(/.{3}/g).map((part) => (part[0] === 'r' ? 4 : 0) + (part[1] === 'w' ? 2 : 0) + (part[2] === 'x' ? 1 : 0)).join('');
}
