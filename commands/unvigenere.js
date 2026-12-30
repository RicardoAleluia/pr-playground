export const description = 'Decode with a key word: unvigenere <key> <text>';

export function run([key, ...rest]) {
  if (!/^[a-z]+$/i.test(key ?? '')) throw new Error('expected a key with only letters');
  let index = 0;
  return rest.join(' ').replace(/[a-z]/gi, (char) => {
    const base = char <= 'Z' ? 65 : 97;
    const shift = key.toLowerCase().charCodeAt(index % key.length) - 97;
    index += 1;
    return String.fromCharCode(((char.charCodeAt(0) - base - shift + 26) % 26) + base);
  });
}
