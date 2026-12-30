export const description = 'Body mass index: bmi <kilograms> <metres>';

export function run(args) {
  const [weight, height] = args.map(Number);
  if (args.length !== 2 || !(weight > 0) || !(height > 0 && height < 3)) throw new Error('expected <kilograms> <metres>');
  return (weight / height ** 2).toFixed(1);
}
