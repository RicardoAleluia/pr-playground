export const description = 'Scale amounts: scale-recipe <from> <to servings> <amounts>';

export function run(args) {
  const [from, to, ...amounts] = args.map(Number);
  if (!(from > 0) || !(to > 0) || !amounts.length || !amounts.every((value) => value >= 0)) throw new Error('expected <from> <to> <amounts>');
  return amounts.map((amount) => Number(((amount * to) / from).toFixed(2))).join(' ');
}
