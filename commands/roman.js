export const description = 'Convert a number (1-3999) to Roman numerals';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

const numerals = [
  [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'],
  [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
];

export function run([input]) {
  let value = parse(input);
  if (value > 3999) throw new Error('expected a number up to 3999');
  let result = '';
  for (const [size, symbol] of numerals) {
    while (value >= size) {
      result += symbol;
      value -= size;
    }
  }
  return result;
}
