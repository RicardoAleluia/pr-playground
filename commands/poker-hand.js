export const description = 'Name a poker hand such as TH JH QH KH AH';

export function run(args) {
  const cards = args.join(' ').toUpperCase().trim().split(/\s+/);
  if (cards.length !== 5 || new Set(cards).size !== 5 || !cards.every((card) => /^[2-9TJQKA][SHDC]$/.test(card))) throw new Error('expected 5 cards such as TH JH QH KH AH');
  const ranks = cards.map((card) => '23456789TJQKA'.indexOf(card[0])).sort((a, b) => a - b);
  const flush = new Set(cards.map((card) => card[1])).size === 1;
  const straight = ranks.join() === '0,1,2,3,12' || ranks.every((rank, index) => rank === ranks[0] + index);
  const groups = [...new Set(ranks)].map((rank) => ranks.filter((other) => other === rank).length).sort((a, b) => b - a).join('');
  if (straight && flush) return ranks[0] === 8 ? 'royal flush' : 'straight flush';
  if (groups === '41') return 'four of a kind';
  if (groups === '32') return 'full house';
  if (flush) return 'flush';
  if (straight) return 'straight';
  return { 311: 'three of a kind', 221: 'two pair', 2111: 'pair' }[groups] ?? 'high card';
}
