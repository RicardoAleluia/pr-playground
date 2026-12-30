export const description = 'Aliquot sequence of a number, up to 20 terms';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

const next = (value) => {
  let total = value > 1 ? 1 : 0;
  for (let divisor = 2; divisor * divisor <= value; divisor += 1) {
    if (value % divisor === 0) total += divisor * divisor === value ? divisor : divisor + value / divisor;
  }
  return total;
};

export function run([input]) {
  const terms = [parse(input)];
  if (terms[0] > 1_000_000_000) throw new Error('expected a number up to 1000000000');
  while (terms.length < 20 && terms.at(-1) > 0 && terms.at(-1) < 1e12 && !terms.slice(0, -1).includes(terms.at(-1))) terms.push(next(terms.at(-1)));
  return terms.join(' ');
}
