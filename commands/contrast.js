export const description = 'Contrast ratio of two hex colours (WCAG)';

const luminance = (color) => {
  const match = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(color ?? '');
  if (!match) throw new Error('expected two colours such as #000000 #ffffff');
  const [r, g, b] = match.slice(1).map((part) => {
    const value = Number.parseInt(part, 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export function run([left, right]) {
  const [low, high] = [luminance(left), luminance(right)].sort((a, b) => a - b);
  const ratio = (high + 0.05) / (low + 0.05);
  const level = ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : ratio >= 3 ? 'AA large text' : 'fail';
  return `${(Math.floor(ratio * 100) / 100).toFixed(2)}:1 ${level}`;
}
