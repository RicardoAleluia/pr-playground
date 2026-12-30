export const description = 'Date of Carnival Tuesday in a year';

export function run([input]) {
  if (!/^\d{4}$/.test(input ?? '') || Number(input) < 1583) throw new Error('expected a year from 1583');
  const year = Number(input);
  const [a, b, c] = [year % 19, Math.floor(year / 100), year % 100];
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const n = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114;
  return new Date(Date.UTC(year, Math.floor(n / 31) - 1, (n % 31) + 1 - 47)).toISOString().slice(0, 10);
}
