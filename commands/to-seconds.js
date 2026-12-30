export const description = 'Convert a duration such as 1h30m or 1:30:00 to seconds';

export function run(args) {
  const input = args.join('').toLowerCase();
  const clock = /^(?:(\d+):)?(\d+):([0-5]\d)$/.exec(input);
  if (clock) return String((Number(clock[1] ?? 0) * 60 + Number(clock[2])) * 60 + Number(clock[3]));
  const units = /^(?:(\d+)d)?(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(input);
  if (!input || !units) throw new Error('expected a duration such as 1h30m');
  const [days, hours, minutes, seconds] = units.slice(1).map((part) => Number(part ?? 0));
  return String(((days * 24 + hours) * 60 + minutes) * 60 + seconds);
}
