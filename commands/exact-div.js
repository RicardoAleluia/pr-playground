export const description = 'Divide with the repeating part in brackets: exact-div <a> <b>';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isSafeInteger(value) || value < 0) throw new Error('expected a whole number');
  return value;
};

export function run([top, bottom]) {
  const [a, b] = [parse(top), parse(bottom)];
  if (!b || b > 100_000) throw new Error('expected a divisor from 1 to 100000');
  const seen = new Map();
  let [rest, digits] = [a % b, ''];
  while (rest && !seen.has(rest)) {
    seen.set(rest, digits.length);
    digits += Math.floor((rest * 10) / b);
    rest = (rest * 10) % b;
  }
  if (rest) digits = `${digits.slice(0, seen.get(rest))}(${digits.slice(seen.get(rest))})`;
  return digits ? `${Math.floor(a / b)}.${digits}` : String(a / b);
}
