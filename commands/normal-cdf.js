export const description = 'Chance of a value up to x: normal-cdf <x> [mean] [deviation]';

export function run(args) {
  const [x, mean = 0, deviation = 1] = args.map(Number);
  if (!args.length || !Number.isFinite(x) || !Number.isFinite(mean) || !(deviation > 0)) throw new Error('expected <x> [mean] [deviation]');
  const z = (x - mean) / deviation;
  if (Math.abs(z) > 7) return z > 0 ? '1' : '0';
  let [term, total] = [z, z];
  for (let n = 1; Math.abs(term) > 1e-15; n += 1) {
    term *= -(z * z) / (2 * n);
    total += term / (2 * n + 1);
    if (n > 500) break;
  }
  return String(Number((0.5 + total / Math.sqrt(2 * Math.PI)).toFixed(4)));
}
