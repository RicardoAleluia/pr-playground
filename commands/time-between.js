export const description = 'Time from one hour to the next: time-between <HH:MM> <HH:MM>';

export function run(args) {
  const [start, end] = args.map((arg) => /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(arg)).map((match) => match && match[1] * 60 + Number(match[2]));
  if (args.length !== 2 || start === null || end === null) throw new Error('expected two times such as 09:00 17:30');
  const total = (end - start + 1440) % 1440;
  return `${Math.floor(total / 60)}h ${total % 60}m`;
}
