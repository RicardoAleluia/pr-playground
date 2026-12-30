export const description = 'Change base: base <from> <to> <value>';

export function run([from, to, input = '']) {
  const [source, target] = [Number(from), Number(to)];
  if (![source, target].every((base) => Number.isInteger(base) && base >= 2 && base <= 36)) {
    throw new Error('expected bases from 2 to 36');
  }
  const value = Number.parseInt(input, source);
  if (value.toString(source) !== input.toLowerCase()) throw new Error(`invalid base ${source} number`);
  return value.toString(target);
}
