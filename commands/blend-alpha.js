export const description = 'Colour over a background: blend-alpha <hex> <opacity %> <background>';

const parse = (color) => {
  const match = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(color ?? '');
  if (!match) throw new Error('expected <hex> <opacity %> <background hex>');
  return match.slice(1).map((part) => Number.parseInt(part, 16));
};

export function run([color, opacity, background]) {
  const [top, back, share] = [parse(color), parse(background), Number(opacity) / 100];
  if (!(share >= 0 && share <= 1)) throw new Error('expected an opacity from 0 to 100');
  return `#${top.map((part, index) => Math.round(part * share + back[index] * (1 - share)).toString(16).padStart(2, '0')).join('')}`;
}
