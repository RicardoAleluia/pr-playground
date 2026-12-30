export const description = 'Width and height of a screen: screen-size <diagonal> <16:9>';

export function run([input, ratio]) {
  const diagonal = Number(input);
  const match = /^(\d+(?:\.\d+)?):(\d+(?:\.\d+)?)$/.exec(ratio ?? '');
  const length = match ? Math.hypot(match[1], match[2]) : 0;
  if (!(diagonal > 0) || !length) throw new Error('expected <diagonal> <ratio such as 16:9>');
  return [match[1], match[2]].map((side) => ((diagonal * side) / length).toFixed(2)).join(' x ');
}
