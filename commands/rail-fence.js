export const description = 'Encode with the rail fence cipher: rail-fence <rails> <text>';

export function run([rails, ...rest]) {
  const count = Number(rails);
  if (!Number.isInteger(count) || count < 2) throw new Error('expected at least 2 rails');
  const rows = Array.from({ length: count }, () => '');
  const cycle = 2 * (count - 1);
  [...rest.join(' ')].forEach((char, index) => {
    const step = index % cycle;
    rows[Math.min(step, cycle - step)] += char;
  });
  return rows.join('');
}
