export const description = 'Add minutes to a time: add-minutes <HH:MM> <minutes>';

export function run([input, amount]) {
  const match = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(input ?? '');
  const minutes = Number(amount);
  if (!match || amount === undefined || !Number.isInteger(minutes)) throw new Error('expected <HH:MM> <minutes>');
  const total = (((Number(match[1]) * 60 + Number(match[2]) + minutes) % 1440) + 1440) % 1440;
  return [Math.floor(total / 60), total % 60].map((part) => String(part).padStart(2, '0')).join(':');
}
