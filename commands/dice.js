export const description = 'Average and range of dice such as 2d6+3';

export function run([input]) {
  const match = /^([1-9]\d*)?d([1-9]\d*)([+-]\d+)?$/i.exec(input ?? '');
  if (!match) throw new Error('expected dice such as 2d6+3');
  const [count, sides, extra] = [Number(match[1] ?? 1), Number(match[2]), Number(match[3] ?? 0)];
  return `min: ${count + extra}\naverage: ${(count * (sides + 1)) / 2 + extra}\nmax: ${count * sides + extra}`;
}
