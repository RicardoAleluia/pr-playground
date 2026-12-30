export const description = 'Write a number in the factorial number system';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isSafeInteger(value) || value < 0) throw new Error('expected a whole number');
  return value;
};

export function run([input]) {
  let rest = parse(input);
  const digits = [];
  for (let base = 1; rest || !digits.length; base += 1) {
    digits.unshift(rest % base);
    rest = Math.floor(rest / base);
  }
  return digits.join(':');
}
