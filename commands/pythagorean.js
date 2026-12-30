export const description = 'List the Pythagorean triples with a hypotenuse up to n';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const limit = parse(input);
  if (limit > 2000) throw new Error('expected a number up to 2000');
  const triples = [];
  for (let c = 5; c <= limit; c += 1) {
    for (let a = 1; 2 * a * a < c * c; a += 1) {
      const b = Math.sqrt(c * c - a * a);
      if (Number.isInteger(b)) triples.push(`${a} ${b} ${c}`);
    }
  }
  return triples.join('\n') || 'none';
}
