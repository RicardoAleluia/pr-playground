export const description = 'CO2 in kg from burning fuel: fuel-co2 <petrol|diesel> <litres>';

const factors = { petrol: 2.31, diesel: 2.68 };

export function run([fuel, amount]) {
  const litres = Number(amount);
  if (!Object.hasOwn(factors, fuel ?? '') || !(litres > 0)) throw new Error('expected <petrol|diesel> <litres>');
  return String(Number((factors[fuel] * litres).toFixed(2)));
}
