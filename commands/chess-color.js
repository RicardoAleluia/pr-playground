export const description = 'Colour of a chess square';

export function run([square]) {
  const match = /^([a-h])([1-8])$/i.exec(square ?? '');
  if (!match) throw new Error('expected a square such as e4');
  return (match[1].toLowerCase().charCodeAt(0) - 96 + Number(match[2])) % 2 ? 'light' : 'dark';
}
