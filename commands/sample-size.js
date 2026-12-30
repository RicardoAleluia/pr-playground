export const description = 'People to survey for a margin of error in %, at 95% confidence';

export function run([input]) {
  const margin = Number(input) / 100;
  if (!(margin > 0 && margin < 1)) throw new Error('expected a margin between 0 and 100');
  return String(Math.ceil(Number((0.9604 / margin ** 2).toFixed(6))));
}
