export const description = 'Write a number as the sum of two squares';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isSafeInteger(value) || value < 0) throw new Error('expected a whole number');
  return value;
};

export function run([input]) {
  const value = parse(input);
  const ways = [];
  for (let a = 0; 2 * a * a <= value; a += 1) {
    const b = Math.sqrt(value - a * a);
    if (Number.isInteger(b)) ways.push(`${a}² + ${b}²`);
  }
  return ways.join('\n') || 'none';
}
