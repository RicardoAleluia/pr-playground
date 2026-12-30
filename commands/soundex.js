export const description = 'Soundex code of a name';

const codes = { b: 1, f: 1, p: 1, v: 1, c: 2, g: 2, j: 2, k: 2, q: 2, s: 2, x: 2, z: 2, d: 3, t: 3, l: 4, m: 5, n: 5, r: 6 };

export function run([name]) {
  if (!/^[a-z]+$/i.test(name ?? '')) throw new Error('expected a name with only letters');
  const letters = [...name.toLowerCase()];
  let output = letters[0].toUpperCase();
  let last = codes[letters[0]];
  for (const letter of letters.slice(1)) {
    const code = codes[letter];
    if (code && code !== last) output += code;
    if (letter !== 'h' && letter !== 'w') last = code;
  }
  return output.slice(0, 4).padEnd(4, '0');
}
