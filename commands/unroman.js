export const description = 'Convert Roman numerals to a number';

const values = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
const valid = /^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/;

export function run([input = '']) {
  const roman = input.toUpperCase();
  if (!roman || !valid.test(roman)) throw new Error('expected a Roman numeral');
  const digits = [...roman].map((symbol) => values[symbol]);
  return String(digits.reduce((total, value, index) =>
    total + (value < (digits[index + 1] ?? 0) ? -value : value), 0));
}
