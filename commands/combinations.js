export const description = 'Choose n of up to 12 items: combinations <n> <items>';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

const choose = (count, items) => {
  if (!count) return [[]];
  return items.flatMap((item, index) => choose(count - 1, items.slice(index + 1)).map((rest) => [item, ...rest]));
};

export function run([size, ...items]) {
  const count = parse(size);
  if (items.length > 12 || count > items.length) throw new Error('expected n and at least n items, 12 at most');
  return choose(count, items).map((pick) => pick.join(' ')).join('\n');
}
