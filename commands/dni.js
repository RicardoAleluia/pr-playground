export const description = 'Letter of a Spanish DNI or NIE number';

export function run([input]) {
  const match = /^([XYZ]?)(\d{7,8})$/i.exec(input ?? '');
  if (!match || match[1].length + match[2].length !== 8) throw new Error('expected a number such as 12345678 or X1234567');
  const prefix = match[1] ? 'XYZ'.indexOf(match[1].toUpperCase()) : '';
  return 'TRWAGMYFPDXBNJZSQVHLCKE'[Number(`${prefix}${match[2]}`) % 23];
}
