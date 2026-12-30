export const description = 'Convert RGB to a hex colour: rgb2hex <r> <g> <b>';

export function run(args) {
  const parts = args.map(Number);
  if (parts.length !== 3 || !parts.every((part) => Number.isInteger(part) && part >= 0 && part <= 255)) {
    throw new Error('expected three numbers from 0 to 255');
  }
  return `#${parts.map((part) => part.toString(16).padStart(2, '0')).join('')}`;
}
