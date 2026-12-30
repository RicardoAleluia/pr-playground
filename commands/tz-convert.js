export const description = 'Change the UTC offset of a time: tz-convert <HH:MM> <+01:00> <-05:00>';

const offset = (input) => {
  const match = /^([+-])(\d{1,2})(?::([0-5]\d))?$/.exec(input ?? '');
  if (!match || Number(match[2]) > 14) throw new Error('expected offsets such as +01:00');
  return (Number(match[2]) * 60 + Number(match[3] ?? 0)) * (match[1] === '-' ? -1 : 1);
};

export function run([time, from, to]) {
  const match = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(time ?? '');
  if (!match) throw new Error('expected a time such as 14:30');
  const total = Number(match[1]) * 60 + Number(match[2]) - offset(from) + offset(to);
  const day = Math.floor(total / 1440);
  const minutes = total - day * 1440;
  const clock = [Math.floor(minutes / 60), minutes % 60].map((part) => String(part).padStart(2, '0')).join(':');
  return day ? `${clock} (${day > 0 ? 'next' : 'previous'} day)` : clock;
}
