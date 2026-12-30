export const description = 'Colour text for the terminal: ansi-color <colour> <text>';

const names = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'];

export function run([color, ...rest]) {
  const index = names.indexOf(color);
  if (index === -1) throw new Error(`expected a colour: ${names.join(', ')}`);
  return `\u001b[${30 + index}m${rest.join(' ')}\u001b[0m`;
}
