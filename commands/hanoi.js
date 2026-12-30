export const description = 'List the moves that solve the Tower of Hanoi, up to 10 discs';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

const solve = (discs, from, to, spare) => (discs
  ? [...solve(discs - 1, from, spare, to), `${from}->${to}`, ...solve(discs - 1, spare, to, from)]
  : []);

export function run([input]) {
  const discs = parse(input);
  if (discs > 10) throw new Error('expected 1 to 10 discs');
  return solve(discs, 'A', 'C', 'B').join(' ');
}
