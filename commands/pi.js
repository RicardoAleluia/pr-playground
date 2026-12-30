export const description = 'Pi with n decimals, up to 1000';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isSafeInteger(value) || value < 0) throw new Error('expected a whole number');
  return value;
};

export function run([input]) {
  const places = parse(input);
  if (places > 1000) throw new Error('expected 0 to 1000 decimals');
  const unit = 10n ** BigInt(places + 10);
  const arctan = (inverse) => {
    let term = unit / inverse;
    let total = term;
    for (let n = 3n, sign = -1n; term; n += 2n, sign = -sign) {
      term /= inverse * inverse;
      total += (sign * term) / n;
    }
    return total;
  };
  const digits = String((4n * (4n * arctan(5n) - arctan(239n))) / 10n ** 10n);
  return places ? `${digits[0]}.${digits.slice(1)}` : digits;
}
