export const description = 'Resistor in ohms for an LED: led-resistor <supply V> <LED V> <mA>';

export function run(args) {
  const [supply, drop, current] = args.map(Number);
  if (args.length !== 3 || !(drop > 0) || !(supply > drop) || !(current > 0)) throw new Error('expected <supply V> <LED V> <mA>');
  return String(Math.ceil(Number(((supply - drop) / (current / 1000)).toFixed(6))));
}
