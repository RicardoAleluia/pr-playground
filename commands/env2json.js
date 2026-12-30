export const description = 'Convert .env lines to JSON';

export function run(args) {
  const lines = args.join('\n').split('\n').map((line) => line.trim()).filter((line) => line && !line.startsWith('#'));
  const pairs = lines.map((line) => /^(?:export\s+)?([A-Za-z_]\w*)\s*=\s*(.*)$/.exec(line));
  if (!pairs.length || pairs.includes(null)) throw new Error('expected lines such as NAME=value');
  return JSON.stringify(Object.fromEntries(pairs.map(([, name, value]) => [name, value.replace(/^(["'])(.*)\1$/, '$2')])));
}
