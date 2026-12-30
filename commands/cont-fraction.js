export const description = 'Write a fraction as a continued fraction';

export function run([input]) {
  const match = /^(\d+)\/(\d+)$/.exec(input ?? '');
  if (!match || Number(match[2]) === 0) throw new Error('expected a fraction such as 415/93');
  let [top, bottom] = [Number(match[1]), Number(match[2])];
  const terms = [];
  while (bottom) {
    terms.push(Math.floor(top / bottom));
    [top, bottom] = [bottom, top % bottom];
  }
  return `[${terms.join(', ')}]`;
}
