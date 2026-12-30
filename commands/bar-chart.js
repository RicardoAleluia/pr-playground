export const description = 'Draw one bar per number, up to 40 characters wide';

export function run(args) {
  const values = args.map(Number);
  if (!values.length || !values.every((value) => value >= 0)) throw new Error('expected positive numbers');
  const largest = Math.max(...values);
  const scale = largest > 40 ? 40 / largest : 1;
  const width = Math.max(...args.map((label) => label.length));
  return values.map((value, index) => `${args[index].padStart(width)} | ${'#'.repeat(Math.round(value * scale))}`).join('\n');
}
