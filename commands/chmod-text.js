export const description = 'Describe octal file permissions such as 755';

export function run([input]) {
  if (!/^[0-7]{3}$/.test(input ?? '')) throw new Error('expected permissions such as 755');
  return [...input].map((digit) => `${digit & 4 ? 'r' : '-'}${digit & 2 ? 'w' : '-'}${digit & 1 ? 'x' : '-'}`).join('');
}
