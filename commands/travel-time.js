export const description = 'Travel time: travel-time <km> <km/h>';

export function run(args) {
  const [distance, speed] = args.map(Number);
  if (args.length !== 2 || !(distance > 0) || !(speed > 0)) throw new Error('expected <km> <km/h>');
  const minutes = Math.round((distance / speed) * 60);
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
}
