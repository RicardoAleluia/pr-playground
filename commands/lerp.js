export const description = 'Value between two numbers: lerp <start> <end> <fraction>';

export function run(args) {
  const [start, end, fraction] = args.map(Number);
  if (args.length !== 3 || ![start, end, fraction].every(Number.isFinite)) throw new Error('expected three numbers');
  return String(Number((start + (end - start) * fraction).toFixed(10)));
}
