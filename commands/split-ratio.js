export const description = 'Share an amount in a ratio: split-ratio <amount> <parts>';

export function run([input, ...parts]) {
  const cents = Math.round(Number(input) * 100);
  const weights = parts.map(Number);
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  if (!(cents >= 0) || !weights.every((weight) => weight >= 0) || !(total > 0)) throw new Error('expected <amount> <parts>');
  let [used, given] = [0, 0];
  return weights.map((weight) => {
    used += weight;
    const share = Math.round((cents * used) / total) - given;
    given += share;
    return (share / 100).toFixed(2);
  }).join(' ');
}
