export const description = 'Reverse the byte order of a hexadecimal number';

export function run([input]) {
  const digits = (input ?? '').replace(/^0x/i, '');
  if (!/^(?:[0-9a-f]{2})+$/i.test(digits)) throw new Error('expected whole bytes in hexadecimal');
  return digits.match(/../g).reverse().join('').toLowerCase();
}
