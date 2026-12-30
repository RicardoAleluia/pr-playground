export const description = 'Validate an ORCID researcher ID';

export function run([input]) {
  const text = (input ?? '').replace(/^https?:\/\/orcid\.org\//, '').replaceAll('-', '').toUpperCase();
  if (!/^\d{15}[\dX]$/.test(text)) throw new Error('expected an ID such as 0000-0002-1825-0097');
  const total = [...text.slice(0, 15)].reduce((sum, digit) => (sum + Number(digit)) * 2, 0);
  const check = (12 - (total % 11)) % 11;
  return text[15] === (check === 10 ? 'X' : String(check)) ? 'valid' : 'invalid';
}
