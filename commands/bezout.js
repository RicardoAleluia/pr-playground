export const description = 'Find x and y where ax + by is the greatest common divisor';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([left, right]) {
  const [a, b] = [parse(left), parse(right)];
  let [r, nextR, x, nextX, y, nextY] = [a, b, 1, 0, 0, 1];
  while (nextR) {
    const quotient = Math.floor(r / nextR);
    [r, nextR] = [nextR, r - quotient * nextR];
    [x, nextX] = [nextX, x - quotient * nextX];
    [y, nextY] = [nextY, y - quotient * nextY];
  }
  return `${a}*${x} + ${b}*${y} = ${r}`;
}
