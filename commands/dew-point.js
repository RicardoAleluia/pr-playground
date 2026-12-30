export const description = 'Dew point in Celsius: dew-point <temperature> <humidity %>';

export function run(args) {
  const [temperature, humidity] = args.map(Number);
  if (args.length !== 2 || !(temperature > -45 && temperature <= 60) || !(humidity > 0 && humidity <= 100)) {
    throw new Error('expected <temperature> <humidity %>');
  }
  const value = Math.log(humidity / 100) + (17.62 * temperature) / (243.12 + temperature);
  return ((243.12 * value) / (17.62 - value)).toFixed(1);
}
