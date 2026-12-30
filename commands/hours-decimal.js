export const description = 'Convert a time such as 7:45 to decimal hours';

export function run([input]) {
  const match = /^(\d+):([0-5]\d)$/.exec(input ?? '');
  if (!match) throw new Error('expected a time such as 7:45');
  return String(Number((Number(match[1]) + match[2] / 60).toFixed(4)));
}
