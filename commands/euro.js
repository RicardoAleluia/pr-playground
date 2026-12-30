export const description = 'Format an amount in euros the Portuguese way';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return value;
};

export function run([input]) {
  const [whole, cents] = Math.abs(parse(input)).toFixed(2).split('.');
  const sign = Number(input) < 0 && Number(whole + cents) ? '-' : '';
  return `${sign}${whole.replace(/\B(?=(\d{3})+$)/g, ' ')},${cents} €`;
}
