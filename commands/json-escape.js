export const description = 'Escape text for use inside a JSON string';

export function run(args) {
  return JSON.stringify(args.join(' ')).slice(1, -1);
}
