export const description = 'Alternate lower and upper case letters';

export function run(args) {
  let index = 0;
  return args.join(' ').replace(/\p{L}/gu, (char) => {
    index += 1;
    return index % 2 ? char.toLowerCase() : char.toUpperCase();
  });
}
