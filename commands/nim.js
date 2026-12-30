export const description = 'Best move in Nim, where taking the last object wins';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isSafeInteger(value) || value < 0) throw new Error('expected a whole number');
  return value;
};

export function run(args) {
  const piles = args.map(parse);
  if (!piles.some(Boolean)) throw new Error('expected pile sizes such as 3 4 5');
  const total = piles.map((pile) => BigInt(pile)).reduce((sum, pile) => sum ^ pile, 0n);
  if (!total) return 'no winning move';
  const index = piles.findIndex((pile) => (BigInt(pile) ^ total) < BigInt(pile));
  return `take ${BigInt(piles[index]) - (BigInt(piles[index]) ^ total)} from pile ${index + 1}`;
}
