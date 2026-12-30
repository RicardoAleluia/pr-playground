export const description = 'Encode with the affine cipher: affine <a> <b> <text>';

export function run([first, second, ...rest]) {
  const [a, b] = [Number(first), Number(second)];
  if (!Number.isInteger(a) || !Number.isInteger(b) || a < 1 || b < 0 || a % 2 === 0 || a % 13 === 0) {
    throw new Error('expected <a> <b> <text>, with a coprime to 26');
  }
  return rest.join(' ').replace(/[a-z]/gi, (char) => {
    const base = char <= 'Z' ? 65 : 97;
    return String.fromCharCode(((a * (char.charCodeAt(0) - base) + b) % 26) + base);
  });
}
