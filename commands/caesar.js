export const description = 'Shift letters: caesar <shift> <text>';

export function run([shift, ...rest]) {
  const offset = Number(shift);
  if (!Number.isInteger(offset)) throw new Error('expected a whole-number shift');
  return rest.join(' ').replace(/[a-z]/gi, (char) => {
    const base = char <= 'Z' ? 65 : 97;
    return String.fromCharCode(((((char.charCodeAt(0) - base + offset) % 26) + 26) % 26) + base);
  });
}
