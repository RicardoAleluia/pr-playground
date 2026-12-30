export const description = 'Straight-line depreciation: depreciation <cost> <residual> <years>';

export function run(args) {
  const [cost, residual, years] = args.map(Number);
  if (args.length !== 3 || !(residual >= 0) || !(cost >= residual) || !Number.isInteger(years) || years < 1 || years > 100) {
    throw new Error('expected <cost> <residual value> <years>');
  }
  const loss = (cost - residual) / years;
  return Array.from({ length: years }, (_, index) => `year ${index + 1}: ${(cost - loss * (index + 1)).toFixed(2)}`).join('\n');
}
