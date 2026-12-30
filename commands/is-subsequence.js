export const description = 'Check whether the letters of one word appear in order in another';

export function run([short, long]) {
  if (!short || !long) throw new Error('expected two words');
  let found = 0;
  for (const char of long) if (char === short[found]) found += 1;
  return found === short.length ? 'yes' : 'no';
}
