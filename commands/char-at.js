export const description = 'Character at a position, from 0: char-at <position> <text>';

export function run([position, ...rest]) {
  const char = [...rest.join(' ')].at(Number(position));
  if (!Number.isInteger(Number(position)) || char === undefined) throw new Error('position out of range');
  return char;
}
