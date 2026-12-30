export const description = 'Fewest euro notes and coins for an amount';

export function run([input]) {
  const amount = Number(input);
  if (!(amount > 0) || !Number.isFinite(amount)) throw new Error('expected a positive amount');
  let cents = Math.round(amount * 100);
  const parts = [];
  for (const value of [50_000, 20_000, 10_000, 5000, 2000, 1000, 500, 200, 100, 50, 20, 10, 5, 2, 1]) {
    const count = Math.floor(cents / value);
    if (count) parts.push(`${count} x ${value < 100 ? `${value}c` : `€${value / 100}`}`);
    cents %= value;
  }
  return parts.join('\n');
}
