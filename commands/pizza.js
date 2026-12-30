export const description = 'Best pizza by price per area, as diameter/price';

export function run(args) {
  const pizzas = args.map((arg) => {
    const [size, price] = arg.split('/').map(Number);
    if (!(size > 0) || !(price > 0)) throw new Error('expected pizzas such as 30/9.50 40/14');
    return { arg, cost: price / (Math.PI * (size / 2) ** 2) };
  });
  if (!pizzas.length) throw new Error('expected pizzas such as 30/9.50 40/14');
  return pizzas.reduce((best, pizza) => (pizza.cost < best.cost ? pizza : best)).arg;
}
