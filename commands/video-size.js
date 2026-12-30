export const description = 'Size of a video in megabytes: video-size <Mbit/s> <minutes>';

export function run(args) {
  const [rate, minutes] = args.map(Number);
  if (args.length !== 2 || ![rate, minutes].every((value) => value > 0)) throw new Error('expected a positive <rate> <minutes>');
  return String(Number(((rate * minutes * 60) / 8).toPrecision(6)));
}
