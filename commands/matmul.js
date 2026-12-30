export const description = 'Multiply matrices: matmul <1,2;3,4> <5,6;7,8>';

const parse = (input) => {
  const rows = (input ?? '').split(';').map((row) => row.split(',').map(Number));
  if (!input || !rows.every((row) => row.length === rows[0].length && row.every(Number.isFinite))) {
    throw new Error('expected matrices such as 1,2;3,4');
  }
  return rows;
};

export function run([left, right]) {
  const [a, b] = [parse(left), parse(right)];
  if (a[0].length !== b.length) throw new Error('the matrix sizes do not match');
  return a
    .map((row) => b[0].map((_, column) => row.reduce((total, value, index) => total + value * b[index][column], 0)).join(','))
    .join(';');
}
