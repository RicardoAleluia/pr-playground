export const description = 'Print size in cm: print-size <pixels wide> <pixels high> <dpi>';

export function run(args) {
  const [width, height, dpi] = args.map(Number);
  if (args.length !== 3 || ![width, height, dpi].every((value) => value > 0)) throw new Error('expected <width> <height> <dpi>');
  return [width, height].map((side) => ((side / dpi) * 2.54).toFixed(1)).join(' x ');
}
