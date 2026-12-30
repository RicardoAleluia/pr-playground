export const description = 'Pressure in kPa of an ideal gas: gas-pressure <moles> <litres> <kelvin>';

export function run(args) {
  const [moles, litres, kelvin] = args.map(Number);
  if (args.length !== 3 || ![moles, litres, kelvin].every((value) => value > 0)) throw new Error('expected a positive <moles> <litres> <kelvin>');
  return String(Number(((moles * 8.314462618 * kelvin) / litres).toPrecision(6)));
}
