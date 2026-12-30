export const description = 'Square root with many decimals: sqrt-digits <number> <decimals>';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isSafeInteger(value) || value < 0) throw new Error('expected a whole number');
  return value;
};

export function run([input, decimals]) {
  const [value, places] = [parse(input), parse(decimals)];
  if (places > 1000) throw new Error('expected up to 1000 decimals');
  const target = BigInt(value) * 100n ** BigInt(places);
  let guess = target + 1n;
  let next = (guess + 1n) / 2n;
  while (next < guess) {
    guess = next;
    next = (guess + target / guess) / 2n;
  }
  const digits = String(guess).padStart(places + 1, '0');
  return places ? `${digits.slice(0, -places)}.${digits.slice(-places)}` : digits;
}
