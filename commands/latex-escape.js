export const description = 'Escape the special characters of LaTeX';

const special = { '\\': '\\textbackslash{}', '~': '\\textasciitilde{}', '^': '\\textasciicircum{}' };

export function run(args) {
  return args.join(' ').replace(/[\\{}$&#%_~^]/g, (char) => special[char] ?? `\\${char}`);
}
