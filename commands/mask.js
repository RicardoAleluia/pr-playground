export const description = 'Hide all but the last characters: mask <visible> <text>';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isSafeInteger(value) || value < 0) throw new Error('expected a whole number');
  return value;
};

export function run([visible, ...rest]) {
  const chars = [...rest.join(' ')];
  const hidden = Math.max(0, chars.length - parse(visible));
  return '*'.repeat(hidden) + chars.slice(hidden).join('');
}
