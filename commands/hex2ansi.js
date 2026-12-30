export const description = 'Closest of the 256 terminal colours to a hex colour';

export function run([color]) {
  const match = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(color ?? '');
  if (!match) throw new Error('expected a colour such as #ff8800');
  const parts = match.slice(1).map((part) => Number.parseInt(part, 16));
  const levels = [0, 95, 135, 175, 215, 255];
  const palette = [
    ...Array.from({ length: 216 }, (_, index) => [Math.floor(index / 36), Math.floor(index / 6) % 6, index % 6].map((level) => levels[level])),
    ...Array.from({ length: 24 }, (_, index) => Array(3).fill(8 + index * 10)),
  ];
  const distances = palette.map((entry) => Math.hypot(...entry.map((part, index) => part - parts[index])));
  return String(16 + distances.indexOf(Math.min(...distances)));
}
