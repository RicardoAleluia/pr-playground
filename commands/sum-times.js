export const description = 'Add durations such as 1:30 and 0:45';

export function run(args) {
  const times = args.map((arg) => /^(\d+):([0-5]\d)$/.exec(arg));
  if (!times.length || times.includes(null)) throw new Error('expected durations such as 1:30 0:45');
  const total = times.reduce((sum, match) => sum + Number(match[1]) * 60 + Number(match[2]), 0);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}
