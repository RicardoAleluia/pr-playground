export const description = 'Add letter values, where A is 1 and Z is 26';

export function run(args) {
  const letters = args.join('').toLowerCase().match(/[a-z]/g) ?? [];
  return String(letters.reduce((total, letter) => total + letter.charCodeAt(0) - 96, 0));
}
