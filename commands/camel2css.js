export const description = 'Convert a JavaScript style name to CSS';

export function run([input]) {
  if (!/^[A-Za-z]+$/.test(input ?? '')) throw new Error('expected a name such as backgroundColor');
  return input.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`);
}
