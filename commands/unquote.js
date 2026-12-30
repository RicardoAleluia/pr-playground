export const description = 'Remove matching quotes around text';

export function run(args) {
  const text = args.join(' ').trim();
  return /^(["'`]).*\1$/s.test(text) && text.length > 1 ? text.slice(1, -1) : text;
}
