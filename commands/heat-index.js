export const description = 'How hot it feels in Celsius: heat-index <temperature> <humidity %>';

export function run(args) {
  const [celsius, humidity] = args.map(Number);
  if (args.length !== 2 || !(celsius >= 27 && celsius <= 50) || !(humidity >= 40 && humidity <= 100)) throw new Error('expected 27 to 50 °C and 40 to 100% humidity');
  const [t, r] = [(celsius * 9) / 5 + 32, humidity];
  const index = -42.379 + 2.04901523 * t + 10.14333127 * r - 0.22475541 * t * r - 0.00683783 * t * t - 0.05481717 * r * r
    + 0.00122874 * t * t * r + 0.00085282 * t * r * r - 0.00000199 * t * t * r * r;
  return (((index - 32) * 5) / 9).toFixed(1);
}
