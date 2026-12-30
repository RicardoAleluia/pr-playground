export const description = 'pH from hydrogen ions in mol/L: ph <concentration>';

export function run([input]) {
  const concentration = Number(input);
  if (!(concentration > 0)) throw new Error('expected a positive <concentration>');
  return String(Number((-Math.log10(concentration)).toPrecision(6)));
}
