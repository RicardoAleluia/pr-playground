export const description = 'First n terms of the look-and-say sequence';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const count = parse(input);
  if (count > 40) throw new Error('expected a number up to 40');
  const terms = ['1'];
  while (terms.length < count) terms.push(terms.at(-1).replace(/(\d)\1*/g, (part) => `${part.length}${part[0]}`));
  return terms.join(' ');
}
