export const description = 'Write a MAC address with colons';

export function run([input]) {
  const digits = (input ?? '').replace(/[:.-]/g, '').toLowerCase();
  if (!/^[0-9a-f]{12}$/.test(digits)) throw new Error('expected a MAC address');
  return digits.match(/../g).join(':');
}
