export const description = 'Text between two marks: between <start> <end> <text>';

export function run([start, end, ...rest]) {
  if (!start || !end) throw new Error('expected <start> <end> <text>');
  const parts = [];
  const text = rest.join(' ');
  for (let from = text.indexOf(start); from !== -1; from = text.indexOf(start, from)) {
    const to = text.indexOf(end, from + start.length);
    if (to === -1) break;
    parts.push(text.slice(from + start.length, to));
    from = to + end.length;
  }
  return parts.join('\n') || 'none';
}
