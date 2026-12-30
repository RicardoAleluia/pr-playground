export const description = 'Running pace per km: pace <km> <minutes>';

export function run(args) {
  const [distance, minutes] = args.map(Number);
  if (args.length !== 2 || !(distance > 0) || !(minutes > 0)) throw new Error('expected <km> <minutes>');
  const seconds = Math.round((minutes * 60) / distance);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')} /km`;
}
