export const description = 'Resonant frequency in hertz: lc-resonance <millihenries> <microfarads>';

export function run(args) {
  const [inductance, capacitance] = args.map(Number);
  if (args.length !== 2 || !(inductance > 0) || !(capacitance > 0)) throw new Error('expected <millihenries> <microfarads>');
  return String(Number((1 / (2 * Math.PI * Math.sqrt(inductance * capacitance * 1e-9))).toFixed(2)));
}
