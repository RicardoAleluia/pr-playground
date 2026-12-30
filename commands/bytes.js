export const description = 'Format a byte count for reading';

const units = ['B', 'KiB', 'MiB', 'GiB', 'TiB'];

export function run([input]) {
  let value = Number(input);
  if (input === undefined || !(value >= 0)) throw new Error('expected a byte count');
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }
  return `${Number(value.toFixed(2))} ${units[unit]}`;
}
