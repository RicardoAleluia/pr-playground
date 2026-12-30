export const description = 'Split a bill to the cent: split-bill <total> <people>';

export function run(args) {
  const [total, people] = args.map(Number);
  if (args.length !== 2 || !(total >= 0) || !Number.isInteger(people) || people < 1) throw new Error('expected <total> <people>');
  const cents = Math.round(total * 100);
  const [share, extra] = [Math.floor(cents / people), cents % people];
  const line = (count, value) => `${count} x ${(value / 100).toFixed(2)}`;
  return extra ? `${line(extra, share + 1)}\n${line(people - extra, share)}` : line(people, share);
}
