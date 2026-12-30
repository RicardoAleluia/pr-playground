export const description = 'Replace tabs with spaces: expand-tabs <width> <text>';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([width, ...rest]) {
  const size = parse(width);
  return rest.join(' ').split('\n').map((line) => {
    let output = '';
    for (const char of line) output += char === '\t' ? ' '.repeat(size - (output.length % size)) : char;
    return output;
  }).join('\n');
}
