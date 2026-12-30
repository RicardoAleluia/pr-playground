export const description = 'Check digits of an IBAN: iban-digits <country> <account number>';

export function run([country, ...rest]) {
  const account = rest.join('').replace(/\s/g, '').toUpperCase();
  if (!/^[a-z]{2}$/i.test(country ?? '') || !/^[A-Z\d]{11,30}$/.test(account)) throw new Error('expected <country> <account number>');
  const digits = `${account}${country.toUpperCase()}00`.replace(/[A-Z]/g, (char) => char.charCodeAt(0) - 55);
  return String(98n - (BigInt(digits) % 97n)).padStart(2, '0');
}
