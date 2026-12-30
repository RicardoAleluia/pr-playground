export const description = 'Predict a race time: race-time <km> <minutes> <new km>';

export function run(args) {
  const [distance, minutes, target] = args.map(Number);
  if (args.length !== 3 || ![distance, minutes, target].every((value) => value > 0)) throw new Error('expected <km> <minutes> <new km>');
  const seconds = Math.round(minutes * 60 * (target / distance) ** 1.06);
  return [Math.floor(seconds / 3600), Math.floor((seconds % 3600) / 60), seconds % 60].map((part) => String(part).padStart(2, '0')).join(':');
}
