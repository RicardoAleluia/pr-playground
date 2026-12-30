export const description = 'Wind chill in Celsius: wind-chill <temperature> <km/h>';

export function run(args) {
  const [temperature, wind] = args.map(Number);
  if (args.length !== 2 || !(temperature <= 10) || !(wind >= 4.8)) {
    throw new Error('expected at most 10 °C and at least 4.8 km/h of wind');
  }
  const speed = wind ** 0.16;
  return (13.12 + 0.6215 * temperature - 11.37 * speed + 0.3965 * temperature * speed).toFixed(1);
}
