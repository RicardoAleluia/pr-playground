export const description = 'Fewest US bills and coins for an amount';

export function run([input]) {
  const amount = Number(input);
  if (!(amount > 0) || !Number.isFinite(amount)) throw new Error('expected a positive amount');
  let cents = Math.round(amount * 100);
  const parts = [];
  for (const value of [10_000, 5000, 2000, 1000, 500, 100, 25, 10, 5, 1]) {
    const count = Math.floor(cents / value);
    if (count) parts.push(`${count} x ${value < 100 ? `${value}c` : `$${value / 100}`}`);
    cents %= value;
  }
  return parts.join('\n');
}
