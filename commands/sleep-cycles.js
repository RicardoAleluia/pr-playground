export const description = 'Bedtimes for 6, 5 and 4 sleep cycles before a wake-up time';

export function run([input]) {
  const match = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(input ?? '');
  if (!match) throw new Error('expected a time such as 07:00');
  const wake = Number(match[1]) * 60 + Number(match[2]);
  return [6, 5, 4].map((cycles) => {
    const minutes = (wake - cycles * 90 - 15 + 1440) % 1440;
    return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
  }).join(' ');
}
