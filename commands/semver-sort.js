export const description = 'Sort versions from oldest to newest';

export function run(args) {
  const parse = (input) => {
    const match = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(input);
    if (!match) throw new Error('expected versions such as 1.2.3');
    return match.slice(1).map(Number);
  };
  if (!args.length) throw new Error('expected versions such as 1.2.3');
  return args.map((text) => ({ text, parts: parse(text) }))
    .sort((a, b) => a.parts[0] - b.parts[0] || a.parts[1] - b.parts[1] || a.parts[2] - b.parts[2])
    .map(({ text }) => text)
    .join(' ');
}
