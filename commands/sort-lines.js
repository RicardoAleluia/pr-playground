export const description = 'Sort lines alphabetically';

export function run(args) {
  return args.join('\n').split('\n').sort((a, b) => a.localeCompare(b, 'en')).join('\n');
}
