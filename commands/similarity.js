export const description = 'Similarity of two words as a percentage';

const pairs = (word) => Array.from({ length: word.length - 1 }, (_, index) => word.slice(index, index + 2));

export function run(args) {
  const [left, right] = args.map((word) => word.toLowerCase());
  if (!(left?.length > 1 && right?.length > 1)) throw new Error('expected two words of at least two letters');
  const remaining = pairs(right);
  const total = left.length + right.length - 2;
  let shared = 0;
  for (const pair of pairs(left)) {
    const index = remaining.indexOf(pair);
    if (index === -1) continue;
    remaining.splice(index, 1);
    shared += 1;
  }
  return `${Number(((200 * shared) / total).toFixed(2))}%`;
}
