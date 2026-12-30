export const description = 'Average bitrate in Mbit/s: bitrate <megabytes> <minutes>';

export function run(args) {
  const [size, minutes] = args.map(Number);
  if (args.length !== 2 || ![size, minutes].every((value) => value > 0)) throw new Error('expected a positive <size> <minutes>');
  return String(Number(((size * 8) / (minutes * 60)).toPrecision(6)));
}
