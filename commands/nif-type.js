export const description = 'Kind of holder of a Portuguese tax number';

export function run([input]) {
  if (!/^\d{9}$/.test(input ?? '')) throw new Error('expected 9 digits');
  if (/^(?:[123]|45)/.test(input)) return 'person';
  if (input[0] === '5') return 'company';
  if (input[0] === '6') return 'public body';
  if (input[0] === '8') return 'sole trader';
  return /^[79]/.test(input) ? 'other entity' : 'unknown';
}
