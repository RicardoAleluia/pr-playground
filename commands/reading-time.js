export const description = 'Estimate reading time at 200 words per minute';

export function run(args) {
  const words = args.join(' ').match(/\S+/g)?.length ?? 0;
  const seconds = Math.round((words / 200) * 60);
  return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
}
