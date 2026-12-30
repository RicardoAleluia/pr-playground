export const description = 'Encode text with the Playfair cipher: playfair <key> <text>';

export function run([key, ...rest]) {
  const clean = (text) => text.toLowerCase().replaceAll('j', 'i').replace(/[^a-z]/g, '');
  const letters = clean(rest.join(''));
  if (!key || !clean(key) || !letters) throw new Error('expected <key> <text>');
  const square = [...new Set(`${clean(key)}abcdefghiklmnopqrstuvwxyz`)];
  let output = '';
  for (let index = 0; index < letters.length;) {
    const first = letters[index];
    const paired = index + 1 < letters.length && letters[index + 1] !== first;
    const second = paired ? letters[index + 1] : first === 'x' ? 'q' : 'x';
    index += paired ? 2 : 1;
    const [a, b] = [square.indexOf(first), square.indexOf(second)];
    const [rowA, colA, rowB, colB] = [Math.floor(a / 5), a % 5, Math.floor(b / 5), b % 5];
    if (rowA === rowB) output += square[rowA * 5 + ((colA + 1) % 5)] + square[rowB * 5 + ((colB + 1) % 5)];
    else if (colA === colB) output += square[((rowA + 1) % 5) * 5 + colA] + square[((rowB + 1) % 5) * 5 + colB];
    else output += square[rowA * 5 + colB] + square[rowB * 5 + colA];
  }
  return output;
}
