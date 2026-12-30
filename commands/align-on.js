export const description = 'Line up a separator across lines: align-on <separator> <text>';

export function run([separator, ...rest]) {
  if (!separator || !rest.length) throw new Error('expected <separator> <text>');
  const lines = rest.join('\n').split('\n').map((line) => line.split(separator));
  const width = Math.max(...lines.map(([first]) => first.trimEnd().length));
  return lines.map(([first, ...others]) => (others.length
    ? `${first.trimEnd().padEnd(width)} ${separator} ${others.join(separator).trim()}`
    : first)).join('\n');
}
