export const description = 'Convert light-years to kilometres';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return value;
};

export function run([input]) {
  return String(Number((parse(input) * 9_460_730_472_580.8).toPrecision(8)));
}
