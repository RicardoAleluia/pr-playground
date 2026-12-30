export const description = 'Convert CSS rem to pixels: rem2px <rem> [root size]';

export function run([rem, root = '16']) {
  const [value, size] = [Number(rem), Number(root)];
  if (!rem?.trim() || !Number.isFinite(value) || !(size > 0)) throw new Error('expected <rem> [root size]');
  return `${Number((value * size).toFixed(4))}px`;
}
