export const description = 'New Elo ratings: elo <rating> <rating> <win|draw|loss> [k]';

export function run([first, second, result, factor = '32']) {
  const [a, b, k] = [Number(first), Number(second), Number(factor)];
  const score = { win: 1, draw: 0.5, loss: 0 }[result];
  if (!(a > 0) || !(b > 0) || !(k > 0) || score === undefined) throw new Error('expected <rating> <rating> <win|draw|loss> [k]');
  const change = k * (score - 1 / (1 + 10 ** ((b - a) / 400)));
  return `${Math.round(a + change)} ${Math.round(b - change)}`;
}
