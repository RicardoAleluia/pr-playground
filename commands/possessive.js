export const description = 'Possessive form of a name';

export function run(args) {
  const name = args.join(' ').trim();
  if (!name) throw new Error('expected a name');
  return `${name}${/s$/i.test(name) ? "'" : "'s"}`;
}
