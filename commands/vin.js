export const description = 'Validate a vehicle identification number (North American check digit)';

const values = { A: 1, B: 2, C: 3, D: 4, E: 5, F: 6, G: 7, H: 8, J: 1, K: 2, L: 3, M: 4, N: 5, P: 7, R: 9, S: 2, T: 3, U: 4, V: 5, W: 6, X: 7, Y: 8, Z: 9 };
const weights = [8, 7, 6, 5, 4, 3, 2, 10, 0, 9, 8, 7, 6, 5, 4, 3, 2];

export function run([input = '']) {
  const text = input.toUpperCase();
  if (!/^[A-HJ-NPR-Z\d]{17}$/.test(text)) throw new Error('expected 17 characters, without I, O or Q');
  const rest = [...text].reduce((total, char, index) => total + (values[char] ?? Number(char)) * weights[index], 0) % 11;
  return text[8] === (rest === 10 ? 'X' : String(rest)) ? 'valid' : 'invalid';
}
