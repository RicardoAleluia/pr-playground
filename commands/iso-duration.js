export const description = 'Convert an ISO 8601 duration such as PT1H30M to seconds';

export function run([input]) {
  const match = /^P(?!$)(?:(\d+)W)?(?:(\d+)D)?(?:T(?!$)(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/.exec(input ?? '');
  if (!match) throw new Error('expected a duration such as PT1H30M, without years or months');
  const [weeks, days, hours, minutes, seconds] = match.slice(1).map((part) => Number(part ?? 0));
  return String((((weeks * 7 + days) * 24 + hours) * 60 + minutes) * 60 + seconds);
}
