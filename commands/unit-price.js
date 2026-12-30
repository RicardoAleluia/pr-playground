export const description = 'Compare offers written as price/quantity, cheapest first';

export function run(args) {
  const offers = args.map((arg) => {
    const [price, quantity] = arg.split('/').map(Number);
    if (!(price >= 0) || !(quantity > 0)) throw new Error('expected offers such as 2.50/500 4/1000');
    return { arg, value: price / quantity };
  });
  if (!offers.length) throw new Error('expected offers such as 2.50/500 4/1000');
  return offers.sort((a, b) => a.value - b.value).map(({ arg, value }) => `${arg}: ${Number(value.toPrecision(4))}`).join('\n');
}
