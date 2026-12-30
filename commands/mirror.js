export const description = 'Append the reverse of text to itself';

export function run(args) {
  const chars = [...args.join(' ')];
  return [...chars, ...chars.reverse()].join('');
}
