export const description = 'Hide most of the name in an email address';

export function run([input]) {
  const match = /^([^\s@])([^\s@]*)(@[^\s@]+)$/.exec(input ?? '');
  if (!match) throw new Error('expected an email address');
  return `${match[1]}${'*'.repeat(match[2].length)}${match[3]}`;
}
