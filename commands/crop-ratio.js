export const description = 'Largest crop with a ratio: crop-ratio <width> <height> <16:9>';

export function run([first, second, ratio]) {
  const [width, height] = [Number(first), Number(second)];
  const match = /^([1-9]\d*):([1-9]\d*)$/.exec(ratio ?? '');
  if (!(width > 0) || !(height > 0) || !match) throw new Error('expected <width> <height> <ratio such as 16:9>');
  const shape = match[1] / match[2];
  return width / height > shape ? `${Math.round(height * shape)} x ${height}` : `${width} x ${Math.round(width / shape)}`;
}
