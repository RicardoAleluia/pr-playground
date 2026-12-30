export const description = 'File and folder permissions left by a umask such as 022';

export function run([input]) {
  if (!/^0?[0-7]{3}$/.test(input ?? '')) throw new Error('expected a umask such as 022');
  const mask = Number.parseInt(input, 8);
  const format = (mode) => (mode & ~mask).toString(8).padStart(3, '0');
  return `files: ${format(0o666)}\nfolders: ${format(0o777)}`;
}
