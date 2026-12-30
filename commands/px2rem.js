export const description = 'Convert CSS pixels to rem: px2rem <pixels> [root size]';

export function run([pixels, root = '16']) {
  const [value, size] = [Number(pixels), Number(root)];
  if (!pixels?.trim() || !Number.isFinite(value) || !(size > 0)) throw new Error('expected <pixels> [root size]');
  return `${Number((value / size).toFixed(4))}rem`;
}
