export const description = 'Explain a simple cron line such as 30 8 * * 1';

const units = [['minute', 0, 59], ['hour', 0, 23], ['day of the month', 1, 31], ['month', 1, 12], ['day of the week', 0, 7]];

export function run(args) {
  const fields = args.join(' ').trim().split(/\s+/);
  if (fields.length !== 5) throw new Error('expected 5 fields such as 30 8 * * 1');
  return fields.map((field, index) => {
    const [name, low, high] = units[index];
    const parts = field.split(',').map((part) => {
      const match = /^(?:\*|(\d+)(?:-(\d+))?)(?:\/([1-9]\d*))?$/.exec(part);
      if (!match || [match[1], match[2]].some((value) => value && (value < low || value > high))) throw new Error(`invalid ${name}: ${part}`);
      const base = match[1] ? `${match[1]}${match[2] ? ` to ${match[2]}` : ''}` : 'every';
      if (!match[3]) return base;
      return match[1] ? `${base}, in steps of ${match[3]}` : `every ${match[3]}`;
    });
    return `${name}: ${parts.join(' and ')}`;
  }).join('\n');
}
