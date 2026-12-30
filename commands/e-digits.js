export const description = "Euler's number with n decimals, up to 1000";

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isSafeInteger(value) || value < 0) throw new Error('expected a whole number');
  return value;
};

export function run([input]) {
  const places = parse(input);
  if (places > 1000) throw new Error('expected 0 to 1000 decimals');
  let term = 10n ** BigInt(places + 10);
  let total = term;
  for (let n = 1n; term; n += 1n) {
    term /= n;
    total += term;
  }
  const digits = String(total / 10n ** 10n);
  return places ? `${digits[0]}.${digits.slice(1)}` : digits;
}
