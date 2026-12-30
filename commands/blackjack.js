export const description = 'Value of a blackjack hand such as A K';

export function run(cards) {
  const values = cards.map((card) => ({ A: 11, K: 10, Q: 10, J: 10 }[card.toUpperCase()] ?? (/^(?:[2-9]|10)$/.test(card) ? Number(card) : NaN)));
  if (!cards.length || values.some(Number.isNaN)) throw new Error('expected cards such as A K 7');
  let total = values.reduce((sum, value) => sum + value, 0);
  for (let aces = values.filter((value) => value === 11).length; aces && total > 21; aces -= 1) total -= 10;
  if (total === 21 && cards.length === 2) return 'blackjack';
  return total > 21 ? `${total} bust` : String(total);
}
