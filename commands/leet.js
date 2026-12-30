export const description = 'Write text in leetspeak';

const codes = { a: '4', e: '3', i: '1', o: '0', s: '5', t: '7' };

export function run(args) {
  return args.join(' ').replace(/[aeiost]/gi, (char) => codes[char.toLowerCase()]);
}
