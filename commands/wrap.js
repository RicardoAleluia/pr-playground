export const description = 'Wrap text: wrap <width> <text>';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([width, ...rest]) {
  const max = parse(width);
  const lines = [''];
  for (const word of rest.join(' ').split(/\s+/)) {
    const line = lines.at(-1);
    if (!line) lines[lines.length - 1] = word;
    else if (line.length + 1 + word.length <= max) lines[lines.length - 1] = `${line} ${word}`;
    else lines.push(word);
  }
  return lines.join('\n');
}
