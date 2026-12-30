export const description = 'Average price of purchases written as quantity@price';

export function run(args) {
  const orders = args.map((arg) => arg.split('@').map(Number));
  if (!orders.length || !orders.every((order) => order.length === 2 && order[0] > 0 && order[1] >= 0)) throw new Error('expected purchases such as 10@25.50 5@20');
  const quantity = orders.reduce((total, order) => total + order[0], 0);
  return String(Number((orders.reduce((total, [count, price]) => total + count * price, 0) / quantity).toFixed(4)));
}
