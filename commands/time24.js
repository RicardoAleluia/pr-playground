export const description = 'Convert a 12-hour time to 24-hour time';

export function run(args) {
  const match = /^(0?[1-9]|1[0-2]):([0-5]\d)\s*([ap])m$/i.exec(args.join(' '));
  if (!match) throw new Error('expected a time such as 2:30 PM');
  const hour = (Number(match[1]) % 12) + (match[3].toLowerCase() === 'p' ? 12 : 0);
  return `${String(hour).padStart(2, '0')}:${match[2]}`;
}
