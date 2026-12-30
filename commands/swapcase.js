export const description = 'Swap upper and lower case';

export function run(args) {
  const text = args.join(' ');
  return text.replace(/\p{L}/gu, (char) =>
    char === char.toUpperCase() ? char.toLowerCase() : char.toUpperCase());
}
