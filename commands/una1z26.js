export const description = 'Turn alphabet positions such as 8-9 back into letters';

export function run(args) {
  return args.join(' ').replace(/\d+/g, (part) => {
    if (part < 1 || part > 26) throw new Error('expected numbers from 1 to 26');
    return String.fromCharCode(Number(part) + 96);
  }).replaceAll('-', '');
}
