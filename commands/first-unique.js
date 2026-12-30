export const description = 'First character that appears only once';

export function run(args) {
  const chars = [...args.join('')];
  return chars.find((char) => chars.indexOf(char) === chars.lastIndexOf(char)) ?? 'none';
}
