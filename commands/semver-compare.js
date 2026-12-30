export const description = 'Compare two versions: prints <, = or >';

const parse = (input) => {
  const match = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(input ?? '');
  if (!match) throw new Error('expected two versions such as 1.2.3 1.10.0');
  return match.slice(1).map(Number);
};

export function run([left, right]) {
  const [a, b] = [parse(left), parse(right)];
  const index = a.findIndex((part, position) => part !== b[position]);
  if (index === -1) return '=';
  return a[index] < b[index] ? '<' : '>';
}
