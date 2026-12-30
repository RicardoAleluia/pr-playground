export const description = 'Time to download: download-time <megabytes> <megabits per second>';

export function run(args) {
  const [size, speed] = args.map(Number);
  if (args.length !== 2 || !(size >= 0) || !(speed > 0)) throw new Error('expected <megabytes> <megabits per second>');
  const total = Math.ceil((size * 8) / speed);
  return `${Math.floor(total / 3600)}h ${Math.floor((total % 3600) / 60)}m ${total % 60}s`;
}
