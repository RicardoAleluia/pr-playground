export const description = 'Convert degrees, minutes and seconds to decimal degrees';

export function run(args) {
  const [degrees, minutes = 0, seconds = 0] = args.map(Number);
  if (!args.length || !Number.isFinite(degrees) || !(minutes >= 0 && minutes < 60) || !(seconds >= 0 && seconds < 60)) {
    throw new Error('expected <degrees> [minutes] [seconds]');
  }
  const value = Math.abs(degrees) + minutes / 60 + seconds / 3600;
  return String(Number((args[0].startsWith('-') ? -value : value).toFixed(6)));
}
