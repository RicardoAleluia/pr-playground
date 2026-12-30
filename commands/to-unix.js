export const description = 'Convert an ISO date and time to a Unix timestamp';

export function run([input]) {
  const text = input ?? '';
  if (!/^\d{4}-\d\d-\d\d(?:T\d\d:\d\d(?::\d\d)?(?:Z|[+-]\d\d:\d\d)?)?$/.test(text)) throw new Error('expected an ISO date');
  const time = Date.parse(/T.*(?:Z|[+-]\d\d:\d\d)$|^[^T]+$/.test(text) ? text : `${text}Z`);
  if (Number.isNaN(time)) throw new Error('expected an ISO date');
  return String(Math.floor(time / 1000));
}
