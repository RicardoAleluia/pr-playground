export const description = 'Jacobi symbol: jacobi <a> <odd n>';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isSafeInteger(value) || value < 0) throw new Error('expected a whole number');
  return value;
};

export function run([top, bottom]) {
  let [a, n] = [parse(top), parse(bottom)];
  if (n % 2 === 0) throw new Error('expected an odd second number');
  let result = 1;
  a %= n;
  while (a) {
    while (a % 2 === 0) {
      a /= 2;
      if (n % 8 === 3 || n % 8 === 5) result = -result;
    }
    [a, n] = [n, a];
    if (a % 4 === 3 && n % 4 === 3) result = -result;
    a %= n;
  }
  return String(n === 1 ? result : 0);
}
