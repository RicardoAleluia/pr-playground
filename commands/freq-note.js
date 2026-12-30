export const description = 'Closest note to a frequency in hertz';

const names = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export function run([input]) {
  const frequency = Number(input);
  if (!(frequency >= 16 && frequency <= 20_000)) throw new Error('expected a frequency from 16 to 20000');
  const exact = 69 + 12 * Math.log2(frequency / 440);
  const key = Math.round(exact);
  const cents = Math.round((exact - key) * 100);
  return `${names[key % 12]}${Math.floor(key / 12) - 1} ${cents < 0 ? '-' : '+'}${Math.abs(cents)} cents`;
}
