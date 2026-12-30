export const description = 'Write digits as superscript';

const digits = '⁰¹²³⁴⁵⁶⁷⁸⁹';

export function run(args) {
  return args.join(' ').replace(/\d/g, (digit) => digits[digit]).replace(/\+/g, '⁺').replace(/-/g, '⁻');
}
