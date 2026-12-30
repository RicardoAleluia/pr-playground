export const description = 'Calories of a meal: macros <protein g> <carbs g> <fat g>';

export function run(args) {
  const [protein, carbs, fat] = args.map(Number);
  if (args.length !== 3 || ![protein, carbs, fat].every((value) => value >= 0)) throw new Error('expected <protein> <carbs> <fat>');
  return String(Number((protein * 4 + carbs * 4 + fat * 9).toFixed(1)));
}
