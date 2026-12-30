export const description = 'Hex value of a common CSS colour name';

const colors = {
  black: '#000000', white: '#ffffff', red: '#ff0000', green: '#008000', blue: '#0000ff', yellow: '#ffff00', orange: '#ffa500',
  purple: '#800080', pink: '#ffc0cb', brown: '#a52a2a', gray: '#808080', grey: '#808080', cyan: '#00ffff', magenta: '#ff00ff',
  lime: '#00ff00', navy: '#000080', teal: '#008080', olive: '#808000', maroon: '#800000', silver: '#c0c0c0', gold: '#ffd700',
  indigo: '#4b0082', violet: '#ee82ee', coral: '#ff7f50', salmon: '#fa8072', tomato: '#ff6347', turquoise: '#40e0d0', crimson: '#dc143c',
};

export function run([input = '']) {
  const name = input.toLowerCase();
  if (!Object.hasOwn(colors, name)) throw new Error(`expected one of: ${Object.keys(colors).join(', ')}`);
  return colors[name];
}
