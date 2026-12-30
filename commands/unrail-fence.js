export const description = 'Decode the rail fence cipher: unrail-fence <rails> <text>';

export function run([rails, ...rest]) {
  const count = Number(rails);
  if (!Number.isInteger(count) || count < 2) throw new Error('expected at least 2 rails');
  const chars = [...rest.join(' ')];
  const cycle = 2 * (count - 1);
  const row = (index) => Math.min(index % cycle, cycle - (index % cycle));
  const order = chars.map((_, index) => index).sort((a, b) => row(a) - row(b) || a - b);
  const output = [];
  order.forEach((position, index) => {
    output[position] = chars[index];
  });
  return output.join('');
}
