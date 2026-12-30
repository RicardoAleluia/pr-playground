export const description = 'Distance in metres of a throw: throw-range <speed in m/s> <degrees>';

export function run(args) {
  const [speed, degrees] = args.map(Number);
  if (args.length !== 2 || !(speed > 0) || !(degrees > 0 && degrees < 90)) throw new Error('expected <speed> <degrees from 0 to 90>');
  return String(Number(((speed ** 2 * Math.sin((degrees * Math.PI) / 90)) / 9.80665).toFixed(2)));
}
