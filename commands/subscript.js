export const description = 'Write digits as subscript';

const digits = '₀₁₂₃₄₅₆₇₈₉';

export function run(args) {
  return args.join(' ').replace(/\d/g, (digit) => digits[digit]);
}
