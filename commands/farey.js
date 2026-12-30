export const description = 'Farey sequence of order n, up to 50';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const order = parse(input);
  if (order > 50) throw new Error('expected a number up to 50');
  let [a, b, c, d] = [0, 1, 1, order];
  const terms = ['0/1'];
  while (c <= order) {
    const factor = Math.floor((order + b) / d);
    [a, b, c, d] = [c, d, factor * c - a, factor * d - b];
    terms.push(`${a}/${b}`);
  }
  return terms.join(' ');
}
